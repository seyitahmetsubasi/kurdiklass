import os
import re
import sys
import time

import requests

API_URL = "https://ku.wiktionary.org/w/api.php"
HEADERS = {"User-Agent": "KurdiKlassSync/3.0 (https://kurdiklass.org)"}

SUPABASE_URL = os.environ["SUPABASE_URL"].rstrip("/")
SUPABASE_KEY = os.environ["SUPABASE_KEY"]

# Her kategoriden en fazla kaç başlık taranacak.
# Varsayılan değer yüksek: tüm alfabe (A'dan Z'ye) taranır, sadece baştaki harfler değil.
# Denemek için GitHub Actions'ta MAX_PER_CATEGORY ortam değişkenini küçültebilirsin (ör. 300).
MAX_PER_CATEGORY = int(os.environ.get("MAX_PER_CATEGORY", "40000"))

KATEGORILER = [
    ("Kategorî:Navdêr bi kurmancî", "navdêr"),
    ("Kategorî:Lêker bi kurmancî", "lêker"),
    ("Kategorî:Rengdêr bi kurmancî", "rengdêr"),
    ("Kategorî:Hoker bi kurmancî", "hoker"),
]

SB_HEADERS = {
    "apikey": SUPABASE_KEY,
    "Authorization": f"Bearer {SUPABASE_KEY}",
    "Content-Type": "application/json",
}


def http_get_json(url, params=None, headers=None, tries=4):
    last_err = None
    for attempt in range(tries):
        try:
            r = requests.get(url, params=params, headers=headers, timeout=30)
            r.raise_for_status()
            return r.json()
        except Exception as err:  # noqa: BLE001
            last_err = err
            time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"İstek başarısız: {url} -> {last_err}")


def get_existing_words():
    """Supabase'teki mevcut kelimeleri okur (küçük harfe çevrilmiş), tekrar eklememek için."""
    existing = set()
    offset = 0
    page = 1000
    while True:
        rows = http_get_json(
            f"{SUPABASE_URL}/rest/v1/dictionary",
            params={"select": "word", "order": "id.asc", "limit": page, "offset": offset},
            headers=SB_HEADERS,
        )
        if not rows:
            break
        for row in rows:
            w = (row.get("word") or "").strip().lower()
            if w:
                existing.add(w)
        if len(rows) < page:
            break
        offset += page
    return existing


def get_category_titles(cat_name, limit):
    titles = []
    cmcontinue = None
    while len(titles) < limit:
        params = {
            "action": "query",
            "list": "categorymembers",
            "cmtitle": cat_name,
            "cmnamespace": 0,
            "cmlimit": 500,
            "cmsort": "sortkey",
            "cmdir": "asc",
            "format": "json",
        }
        if cmcontinue:
            params["cmcontinue"] = cmcontinue
        res = http_get_json(API_URL, params=params, headers=HEADERS)
        items = res.get("query", {}).get("categorymembers", [])
        for item in items:
            t = item["title"].strip()
            if not t.startswith("-") and not t.endswith("-") and ":" not in t:
                titles.append(t)
                if len(titles) >= limit:
                    break
        cmcontinue = res.get("continue", {}).get("cmcontinue")
        if not cmcontinue or not items:
            break
        time.sleep(0.2)
    return titles


def collect_translations(wikitext, lang):
    found = re.findall(r"\{\{W\+?\|" + lang + r"\|([^}|]+)", wikitext)
    return ", ".join(dict.fromkeys([m.strip() for m in found if m.strip()]))[:250]


def parse_page(title, wikitext, default_pos):
    meaning_tr = collect_translations(wikitext, "tr")
    if not meaning_tr:
        tr_matches = re.findall(r"\*\s*Tirkî\s*:\s*\[\[([^\]]+)\]\]", wikitext)
        meaning_tr = ", ".join(dict.fromkeys([m.strip() for m in tr_matches if m.strip()]))[:250]
    meaning_en = collect_translations(wikitext, "en")

    meaning_ku = ""
    for line in wikitext.splitlines():
        line = line.strip()
        if line.startswith("# ") and not line.startswith("#*") and not line.startswith("#:"):
            clean = re.sub(r"\[\[([^|\]]+\|)?([^\]]+)\]\]", r"\2", line[2:])
            clean = re.sub(r"\{\{[^}]+\}\}", "", clean).strip()
            if len(clean) > 2:
                meaning_ku = clean[:300]
                break

    example_sentence = ""
    for line in wikitext.splitlines():
        line = line.strip()
        if line.startswith("#:"):
            clean_ex = re.sub(r"\[\[([^|\]]+\|)?([^\]]+)\]\]", r"\2", line[2:])
            clean_ex = re.sub(r"['\"]{2,}", "", clean_ex).strip()
            if len(clean_ex) > 4:
                example_sentence = clean_ex[:300]
                break

    # Sitenin Kurmancî -> Türkçe sözlüğü olduğu için Türkçe karşılığı olmayan kayıtlar eklenmez.
    if not meaning_tr:
        return None

    meanings_i18n = {"TR": meaning_tr}
    if meaning_ku:
        meanings_i18n["KU"] = meaning_ku
    if meaning_en:
        meanings_i18n["EN"] = meaning_en
    examples_i18n = {"KU": example_sentence} if example_sentence else {}

    return {
        "word": title,
        "part_of_speech": default_pos,
        "meaning_tr": meaning_tr,
        "meaning_en": meaning_en,
        "meaning_ku": meaning_ku,
        "example_sentence": example_sentence,
        "meanings_i18n": meanings_i18n,
        "examples_i18n": examples_i18n,
    }


def upload_to_supabase(rows):
    url = f"{SUPABASE_URL}/rest/v1/dictionary"
    headers = dict(SB_HEADERS)
    headers["Prefer"] = "return=minimal"
    failed = 0
    for i in range(0, len(rows), 250):
        chunk = rows[i:i + 250]
        r = requests.post(url, json=chunk, headers=headers, timeout=60)
        ok = 200 <= r.status_code < 300
        print(f"Supabase yükleme ({i + len(chunk)}/{len(rows)}): HTTP {r.status_code}")
        if not ok:
            failed += 1
            print("  Hata:", r.text[:300])
    return failed


def main():
    existing = get_existing_words()
    print(f"Supabase'te mevcut kelime: {len(existing)} (bunlar tekrar eklenmeyecek)")

    seen = set(existing)
    new_records = []

    for cat_name, pos in KATEGORILER:
        titles = get_category_titles(cat_name, MAX_PER_CATEGORY)
        print(f"{cat_name}: {len(titles)} başlık bulundu.")
        todo = [t for t in titles if t.lower() not in seen]
        print(f"  Yeni (henüz eklenmemiş) başlık: {len(todo)}")

        for i in range(0, len(todo), 50):
            batch = todo[i:i + 50]
            params = {
                "action": "query",
                "prop": "revisions",
                "rvprop": "content",
                "rvslots": "main",
                "titles": "|".join(batch),
                "format": "json",
            }
            res = http_get_json(API_URL, params=params, headers=HEADERS)
            pages = res.get("query", {}).get("pages", {})
            for pid, pdata in pages.items():
                if int(pid) < 0:
                    continue
                revs = pdata.get("revisions", [])
                if not revs:
                    continue
                wikitext = revs[0].get("slots", {}).get("main", {}).get("*", "")
                title = pdata.get("title", "")
                if title.lower() in seen:
                    continue
                parsed = parse_page(title, wikitext, pos)
                if parsed:
                    seen.add(title.lower())
                    new_records.append(parsed)
            if (i // 50) % 20 == 0:
                print(f"  ...{min(i + 50, len(todo))}/{len(todo)} işlendi, eklenecek: {len(new_records)}")
            time.sleep(0.2)

    print(f"Toplam yeni eklenecek kelime: {len(new_records)}")
    if new_records:
        failed = upload_to_supabase(new_records)
        if failed:
            print(f"UYARI: {failed} parça yüklenemedi.")
            sys.exit(1)
    print("Bitti.")


if __name__ == "__main__":
    main()

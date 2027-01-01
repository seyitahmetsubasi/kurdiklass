import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BarChart3, ChevronDown, ChevronRight, Loader2, RotateCcw } from 'lucide-react';
import { supabase } from '../supabaseClient';
import LEARN_PATH_UNITS, { unitLabel } from '../learnPath/units/index.js';
import { localizeUnit } from '../learnPath/i18n';
import { hostKind } from '../stats';
import { countryName, lessonRows, placeLabel, regionName, unitTotals } from './siteStatsLogic';

// Qutiya "Hejmarên malperê" li /reveber: çend kes hatin, kîjan rûpel hatin dîtin,
// kîjan ders hatin destpêkirin û qedandin, xwendekar li ku dersê dihêlin.
// Dane ji public.stat_summary() tên (tenê rêveber, bi koda telefonê).

const PERIODS = [7, 30, 90];

const PAGE_NAMES = {
  home: 'Ana sayfa',
  learn: 'Lîstik (dersler)',
  ferheng: 'Ferheng',
  'ferheng-word': 'Ferheng kelime sayfaları',
  ders: 'Ders / Vîdeo',
  ebook: 'E-Pirtûk',
  teacher: 'Mamoste',
  civat: 'Civat'
};

const DEVICE_NAMES = { phone: 'Telefon', desktop: 'Bilgisayar' };

function unitHead(u) {
  const label = unitLabel(u.id, u.title, 'UNÎTE');
  return label.toUpperCase() === String(u.title).toUpperCase() ? label : `${label} · ${u.title}`;
}

const fmt = (n) => Number(n || 0).toLocaleString('tr-TR');

function shortDay(iso) {
  const [, m, d] = String(iso).split('-');
  return `${Number(d)}.${Number(m)}`;
}

function Big({ label, value, note }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="text-2xl font-black text-slate-900" data-stat-value>{fmt(value)}</div>
      <div className="text-xs font-bold text-slate-700">{label}</div>
      {note && <div className="text-[11px] text-slate-500 mt-0.5">{note}</div>}
    </div>
  );
}

function Bars({ rows, labelKey, valueKey, format = (v) => v }) {
  const max = Math.max(1, ...rows.map((r) => Number(r[valueKey]) || 0));
  return (
    <div className="flex items-end gap-1 h-28" role="img" aria-label="grafik">
      {rows.map((r) => {
        const v = Number(r[valueKey]) || 0;
        return (
          <div key={r[labelKey]} className="flex-1 min-w-0 flex flex-col items-center justify-end h-full" title={`${format(r[labelKey])}: ${v}`}>
            <span className="text-[10px] font-bold text-slate-600 leading-none mb-0.5">{v || ''}</span>
            <div className="w-full rounded-t bg-brand-700" style={{ height: `${Math.max(v ? 4 : 1, (v / max) * 80)}%`, opacity: v ? 1 : 0.2 }} />
            <span className="text-[9px] text-slate-500 mt-1 truncate w-full text-center">{format(r[labelKey])}</span>
          </div>
        );
      })}
    </div>
  );
}

function List({ title, rows, nameOf, valueKey, empty = 'Henüz yok' }) {
  const max = Math.max(1, ...rows.map((r) => Number(r[valueKey]) || 0));
  return (
    <div className="space-y-1.5">
      <h3 className="text-xs font-black text-slate-800">{title}</h3>
      {rows.length === 0 && <p className="text-xs text-slate-500">{empty}</p>}
      {rows.map((r, i) => (
        <div key={i} className="text-xs">
          <div className="flex justify-between gap-2">
            <span className="truncate text-slate-800">{nameOf(r)}</span>
            <span className="font-bold text-slate-900">{fmt(r[valueKey])}</span>
          </div>
          <div className="h-1.5 rounded bg-slate-100">
            <div className="h-1.5 rounded bg-amber-400" style={{ width: `${(Number(r[valueKey]) / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SiteStats() {
  const kind = typeof window !== 'undefined' ? hostKind(window.location.hostname) : 'live';
  const [days, setDays] = useState(30);
  // Pêşdîtin: bi xwe hejmarên pêşdîtinê nîşan dide, da ku rêveber bikaribe biceribîne.
  const [live, setLive] = useState(kind !== 'preview');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [openUnit, setOpenUnit] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const [main, places] = await Promise.all([
      supabase.rpc('stat_summary', { p_days: days, p_live: live }),
      supabase.rpc('stat_places_summary', { p_days: days, p_live: live })
    ]);
    setLoading(false);
    if (main.error) {
      setError('Sayılar okunamadı. Sayfayı yenileyip tekrar dene.');
      return;
    }
    setData({ ...main.data, places: places.error ? null : places.data });
  }, [days, live]);

  useEffect(() => {
    load();
  }, [load]);

  const units = useMemo(() => LEARN_PATH_UNITS.map((u) => localizeUnit(u, 'KU')), []);
  const rows = useMemo(() => (data ? lessonRows(units, data.lessons || []) : []), [units, data]);
  const totals = data?.totals || {};

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4" id="hejmar" data-site-stats>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-brand-700" />
          <h2 className="text-sm font-black text-slate-900">Hejmarên malperê · Site sayıları</h2>
        </div>
        <div className="flex items-center gap-1.5">
          {PERIODS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setDays(p)}
              aria-pressed={days === p}
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${days === p ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
            >
              {`Son ${p} gün`}
            </button>
          ))}
          <button
            type="button"
            onClick={load}
            title="Yenile"
            aria-label="Yenile"
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800"
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {kind === 'preview' && (
        <label className="flex items-center gap-2 text-xs text-slate-700">
          <input type="checkbox" checked={live} onChange={(e) => setLive(e.target.checked)} />
          Canlı sitenin sayılarını göster (kapalıyken bu önizleme sitesinin sayıları görünür)
        </label>
      )}

      {error && <p className="text-xs font-bold text-red-700">{error}</p>}
      {!data && !error && <p className="text-xs text-slate-500">Yükleniyor…</p>}

      {data && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <Big label="Bugün ziyaretçi" value={totals.visitors_today} />
            <Big label={`Ziyaret (${days} gün)`} value={totals.visitor_days} note="Her gün her kişi bir kez" />
            <Big label="Sayfa görüntüleme" value={totals.views} />
            <Big label="Google'dan gelen" value={totals.google} note="Google aramasından gelen ziyaret" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xs font-black text-slate-800">Haftalık farklı ziyaretçi</h3>
            {(data.weeks || []).length ? (
              <Bars rows={data.weeks} labelKey="week" valueKey="visitors" format={shortDay} />
            ) : (
              <p className="text-xs text-slate-500">Henüz yok</p>
            )}
          </div>

          <div className="space-y-1">
            <h3 className="text-xs font-black text-slate-800">Günlük ziyaretçi</h3>
            <Bars rows={data.days || []} labelKey="day" valueKey="visitors" format={shortDay} />
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-black text-slate-800">Dersler: başlatan ve bitiren</h3>
            <p className="text-[11px] text-slate-600">
              Sadece ilk deneme sayılır (bitmiş dersi tekrar açmak ayrı yazılır). "Yarıda çıktı": derste X'e basıp çıktı,
              yanında hangi noktada çıktığı. "Canı bitti": kalpler bitti. "Kapattı": sayfayı kapatıp gitti.
            </p>
            {units.map((u) => {
              const list = rows.filter((r) => r.unitId === u.id);
              const sum = unitTotals(list);
              const open = openUnit === u.id;
              return (
                <div key={u.id} className="border border-slate-200 rounded-xl" data-stat-unit={u.id}>
                  <button
                    type="button"
                    onClick={() => setOpenUnit(open ? null : u.id)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left"
                  >
                    <span className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                      {open ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                      {unitHead(u)}
                    </span>
                    <span className="text-[11px] text-slate-700">
                      {`${fmt(sum.starts)} başlattı · ${fmt(sum.done)} bitirdi`}
                      {sum.starts ? ` (%${Math.round((sum.done / sum.starts) * 100)})` : ''}
                    </span>
                  </button>
                  {open && (
                    <div className="overflow-x-auto px-3 pb-3">
                      <table className="w-full text-[11px]">
                        <thead>
                          <tr className="text-slate-600 text-left">
                            <th className="py-1 pr-2">Ders</th>
                            <th className="py-1 px-1 text-right">Başlattı</th>
                            <th className="py-1 px-1 text-right">Bitirdi</th>
                            <th className="py-1 px-1 text-right">Yarıda çıktı</th>
                            <th className="py-1 px-1 text-right">Canı bitti</th>
                            <th className="py-1 px-1 text-right">Kapattı</th>
                            <th className="py-1 pl-1 text-right">Tekrar</th>
                          </tr>
                        </thead>
                        <tbody>
                          {list.map((r) => (
                            <tr key={r.lessonId} className={`border-t border-slate-100 ${r.warn ? 'bg-amber-50' : ''}`} data-stat-lesson={r.lessonId}>
                              <td className="py-1 pr-2 text-slate-900">{`${r.index}. ${r.title}`}</td>
                              <td className="py-1 px-1 text-right">{fmt(r.starts)}</td>
                              <td className="py-1 px-1 text-right font-bold">
                                {fmt(r.done)}
                                {r.starts ? <span className="font-normal text-slate-500">{` %${r.donePct}`}</span> : null}
                              </td>
                              <td className="py-1 px-1 text-right">
                                {fmt(r.exits)}
                                {r.exits ? <span className="text-slate-500">{` (%${r.exitPct}'de)`}</span> : null}
                              </td>
                              <td className="py-1 px-1 text-right">{fmt(r.fails)}</td>
                              <td className="py-1 px-1 text-right">{fmt(r.closed)}</td>
                              <td className="py-1 pl-1 text-right text-slate-500">{fmt(r.replays)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <List title="En çok açılan sayfalar" rows={data.pages || []} valueKey="views" nameOf={(r) => PAGE_NAMES[r.page] || r.page} />
            <List title="Nereden geldiler" rows={data.refs || []} valueKey="visitors" nameOf={(r) => r.ref} empty="Henüz başka siteden gelen yok" />
            <List title="Ferheng: en çok bakılan kelimeler" rows={data.words || []} valueKey="views" nameOf={(r) => r.word} />
            <List title="Site dili" rows={data.langs || []} valueKey="visitors" nameOf={(r) => r.lang} />
            <List title="Cihaz" rows={data.devices || []} valueKey="visitors" nameOf={(r) => DEVICE_NAMES[r.device] || r.device} />
          </div>

          <div className="space-y-2" data-stat-places>
            <h3 className="text-xs font-black text-slate-800">Nereden giriyorlar</h3>
            <p className="text-[11px] text-slate-600">
              Ülke güvenilir; il ve şehir internet bağlantısından tahmin edilir, yaklaşıktır (bazen yakındaki büyük şehir görünür).
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              <List
                title="Ülke"
                rows={data.places?.countries || []}
                valueKey="visitors"
                nameOf={(r) => countryName(r.country)}
                empty="Henüz yok"
              />
              <List
                title="İl / bölge"
                rows={data.places?.regions || []}
                valueKey="visitors"
                nameOf={(r) => `${regionName(r.country, r.region)}, ${countryName(r.country)}`}
                empty="Henüz yok"
              />
              <List title="Şehir" rows={data.places?.cities || []} valueKey="visitors" nameOf={placeLabel} empty="Henüz yok" />
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            Çerez yok, kişisel bilgi yok: IP adresi kaydedilmez, aynı kişiyi bir günden fazla tanımak mümkün değil.
            Konum yalnızca toplam sayı olarak tutulur ("Diyarbakır: 12 ziyaretçi"), kimseyle eşleştirilmez.
            Senin (yönetici) ziyaretlerin ve botlar sayılmaz. Ayrıntılı kayıtlar 180 gün tutulur, günlük toplamlar kalır.
          </p>
        </>
      )}
    </div>
  );
}

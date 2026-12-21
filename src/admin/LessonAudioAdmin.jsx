import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Mic,
  Play,
  RotateCcw,
  Square,
  Trash2,
  Volume2,
  X
} from 'lucide-react';
import { supabase } from '../supabaseClient';
import { uploadToR2 } from '../r2Upload';
import LEARN_PATH_UNITS from '../learnPath/units/index.js';
import { localizeUnit } from '../learnPath/i18n';
import {
  collectUnitAudioItems,
  countAudioItems,
  itemVoice,
  loadLessonAudio,
  playAudioUrl,
  setAudioMap,
  spotVoice,
  stopAudio
} from '../learnPath/audio';
import AudioSpotDialog from './AudioSpotDialog';
import { audioFileSlug, extForMime, pickRecorderMime } from './audioFile';
import CHARACTERS from '../learnPath/characters';

// Qutiya "Dengên dersan" li /reveber: rêveber peyv, tîp û hevokên Rêya Hînbûnê
// bi dengê xwe tomar dike. Deng diçe Cloudflare R2 (peldanka ses/), girêdan di
// tabloya public.lesson_audio de (key → url). Di dersan de bişkoka dengê tenê
// li cihê ku tomar heye xuya dibe.

const MAX_SECONDS = 15;
const KIND_LABEL = { letter: 'Tîp · Harf', word: 'Peyv · Kelime', sentence: 'Hevok · Cümle' };

// Kîjan deng: -m- jin, -n- mêr, -nêtar- ferq nake (tenê ji rêveber re, xwendekar nabînin).
const VOICE_STYLE = {
  m: { title: 'Kadın sesi', cls: 'bg-rose-50 text-rose-800 border-rose-200' },
  n: { title: 'Erkek sesi', cls: 'bg-sky-50 text-sky-800 border-sky-200' },
  netar: { title: 'Kadın ya da erkek fark etmez', cls: 'bg-slate-50 text-slate-700 border-slate-200' }
};

function voiceNote(v) {
  const names = v.who.map((w) => CHARACTERS[w].name).join(', ');
  if (v.voice === 'netar') return v.mixed ? `Hem kadın hem erkek söylüyor: ${names}` : 'Konuşan kişi yok';
  return names;
}

function VoiceMark({ item, compact = false, voice = null }) {
  const v = voice || itemVoice(item);
  const st = VOICE_STYLE[v.voice];
  return (
    <span
      data-voice={v.voice}
      title={`${st.title}${voiceNote(v) ? ` · ${voiceNote(v)}` : ''}`}
      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border font-black normal-case tracking-normal ${st.cls} ${
        compact ? 'text-[10px]' : 'text-xs'
      }`}
    >
      {v.mark}
      {!compact && <span className="font-bold">{st.title}</span>}
    </span>
  );
}

const supported = () =>
  typeof window !== 'undefined' &&
  typeof MediaRecorder !== 'undefined' &&
  !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);

function useLessonAudioRows() {
  const [rows, setRows] = useState({});
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    const { data, error: err } = await supabase
      .from('lesson_audio')
      .select('key,text,url,mime,duration_ms,size_bytes,unit_id,updated_at')
      .limit(5000);
    if (err) {
      setError('Ses tablosu okunamadı.');
      return;
    }
    setError('');
    const next = {};
    (data || []).forEach((r) => {
      next[r.key] = r;
    });
    setRows(next);
    setAudioMap(data || []);
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  return { rows, setRows, load, error };
}

// ---------- Ekrana tomarkirinê (ekrana tevahî) ----------
// Cihên nivîsê di dersan de: her yek dikare dengê xwe yê taybet hebe (ji dersê an ji vir).
function SpotList({ unit, item, rows, lessonTitles, onOpen }) {
  const spots = item.spots || [];
  if (!spots.length) return null;
  const own = spots.filter((sp) => rows[sp.key]).length;
  return (
    <details className="text-start rounded-xl border border-slate-200 bg-slate-50" data-audio-spots>
      <summary className="cursor-pointer px-3 py-2 text-xs font-extrabold text-slate-700">
        Derste geçtiği yerler: {spots.length}
        {own ? ` · ${own} yere özel kayıt` : ''}
      </summary>
      <div className="px-3 pb-3 space-y-1.5">
        <p className="text-[11px] text-slate-500">
          Bir yere özel kayıt sadece o yerde çalar; diğer yerler yukarıdaki ortak kaydı çalar. Derste de
          “Nivîsan biguherîne” açıkken hoparlöre tıklayıp aynısını yapabilirsin.
        </p>
        {spots.map((sp) => {
          const row = rows[sp.key];
          const v = spotVoice(sp);
          const name = sp.who && CHARACTERS[sp.who] ? CHARACTERS[sp.who].name : '';
          return (
            <div
              key={sp.key}
              data-audio-spot-row={sp.key}
              className="flex flex-wrap items-center gap-1.5 px-2 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
            >
              <VoiceMark item={item} voice={v} compact />
              <span className="font-bold text-slate-700">{lessonTitles.get(sp.lessonId) || sp.lessonId || unit.title}</span>
              {name && <span className="text-slate-500">· {name}</span>}
              <span className={`ms-auto font-extrabold ${row ? 'text-emerald-700' : 'text-slate-400'}`}>
                {row ? '✓ Bu yere özel' : 'Ortak kayıt'}
              </span>
              {row && (
                <button
                  type="button"
                  onClick={() => playAudioUrl(row.url)}
                  aria-label="Dinle"
                  className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200"
                >
                  <Volume2 className="w-3 h-3" />
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  onOpen({
                    key: sp.key,
                    text: item.text,
                    letter: item.kind === 'letter',
                    who: sp.who,
                    shown: sp.shown,
                    unitId: unit.id
                  })
                }
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-300 font-extrabold text-slate-700"
              >
                <Mic className="w-3 h-3" /> Bu yere kaydet
              </button>
            </div>
          );
        })}
      </div>
    </details>
  );
}

function Recorder({ unit, items, rows, onSaved, onDeleted, onClose, onSpotsChanged }) {
  const [spotOpen, setSpotOpen] = useState(null);
  const [onlyMissing, setOnlyMissing] = useState(false);
  const list = useMemo(
    () => (onlyMissing ? items.filter((i) => !rows[i.key]) : items),
    // Lîsteya "yên kêm" tenê gava fîltre tê guhertin tê çêkirin, da ku piştî tomarkirinê cih neçe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onlyMissing, items]
  );
  const [idx, setIdx] = useState(0);
  const item = list[Math.min(idx, Math.max(0, list.length - 1))];
  const existing = item ? rows[item.key] : null;

  const [phase, setPhase] = useState('idle'); // idle | recording | review | saving
  const [take, setTake] = useState(null); // { blob, url, mime, ms }
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [showList, setShowList] = useState(false);
  const streamRef = useRef(null);
  const recRef = useRef(null);
  const startRef = useRef(0);
  const timerRef = useRef(null);
  const takeRef = useRef(null);
  takeRef.current = take;

  const releaseTake = () => {
    if (takeRef.current?.url) URL.revokeObjectURL(takeRef.current.url);
    setTake(null);
  };

  // Dema ekran tê girtin: mîkrofon û tomar tên berdan.
  useEffect(
    () => () => {
      clearInterval(timerRef.current);
      try {
        if (recRef.current && recRef.current.state !== 'inactive') recRef.current.stop();
      } catch {
        // nothing
      }
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
      if (takeRef.current?.url) URL.revokeObjectURL(takeRef.current.url);
      stopAudio();
    },
    []
  );

  const go = (to) => {
    if (phase === 'recording' || phase === 'saving') return;
    releaseTake();
    setPhase('idle');
    setError('');
    setIdx(Math.max(0, Math.min(list.length - 1, to)));
  };

  const getStream = async () => {
    const live = streamRef.current && streamRef.current.getTracks().some((tr) => tr.readyState === 'live');
    if (live) return streamRef.current;
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
    });
    streamRef.current = stream;
    return stream;
  };

  const startRecording = async () => {
    if (phase === 'recording' || phase === 'saving' || !item) return;
    setError('');
    stopAudio();
    releaseTake();
    let stream;
    try {
      stream = await getStream();
    } catch {
      setError('Mikrofona izin verilmedi. Tarayıcının adres çubuğundaki kilit simgesinden mikrofonu açıp tekrar dene.');
      return;
    }
    const mime = pickRecorderMime();
    let rec;
    try {
      rec = new MediaRecorder(stream, { ...(mime ? { mimeType: mime } : {}), audioBitsPerSecond: 64000 });
    } catch {
      rec = new MediaRecorder(stream);
    }
    const chunks = [];
    rec.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    rec.onstop = () => {
      clearInterval(timerRef.current);
      const type = rec.mimeType || mime || 'audio/webm';
      const blob = new Blob(chunks, { type });
      const ms = Date.now() - startRef.current;
      if (blob.size < 500) {
        setPhase('idle');
        setError('Kayıt çok kısa oldu, tekrar dene.');
        return;
      }
      const url = URL.createObjectURL(blob);
      setTake({ blob, url, mime: type, ms });
      setPhase('review');
      playAudioUrl(url);
    };
    recRef.current = rec;
    startRef.current = Date.now();
    setSeconds(0);
    rec.start();
    setPhase('recording');
    timerRef.current = setInterval(() => {
      const sec = Math.floor((Date.now() - startRef.current) / 1000);
      setSeconds(sec);
      if (sec >= MAX_SECONDS && rec.state === 'recording') rec.stop();
    }, 200);
  };

  const stopRecording = () => {
    const rec = recRef.current;
    if (rec && rec.state === 'recording') rec.stop();
  };

  const save = async () => {
    if (!take || !item || phase === 'saving') return;
    setPhase('saving');
    setError('');
    try {
      const { data } = await supabase.auth.getSession();
      const token = data?.session?.access_token;
      if (!token) throw new Error('Oturum bulunamadı, tekrar giriş yap.');
      const ext = extForMime(take.mime);
      const file = new File([take.blob], `${unit.id}-${audioFileSlug(item.text)}.${ext}`, {
        type: take.mime.split(';')[0]
      });
      const url = await uploadToR2(file, 'ses', token);
      const row = {
        key: item.key,
        text: item.text,
        url,
        mime: take.mime.slice(0, 80),
        duration_ms: Math.min(60000, Math.max(0, Math.round(take.ms))),
        size_bytes: take.blob.size,
        unit_id: unit.id,
        updated_at: new Date().toISOString()
      };
      const { error: err } = await supabase.from('lesson_audio').upsert(row, { onConflict: 'key' });
      if (err) throw new Error('Ses kaydedildi ama tabloya yazılamadı.');
      onSaved(row);
      releaseTake();
      setPhase('idle');
      // Ya din: di lîsteya "yên kêm" de ya din a bê deng, wekî din ya li pey.
      const after = list.findIndex((it, i) => i > idx && !rows[it.key] && it.key !== item.key);
      if (after >= 0) setIdx(after);
      else if (idx < list.length - 1) setIdx(idx + 1);
    } catch (e) {
      setPhase('review');
      setError(e?.message || 'Kaydedilemedi.');
    }
  };

  const remove = async () => {
    if (!existing || phase === 'saving') return;
    if (!window.confirm(`"${item.text}" sesini silmek istiyor musun?`)) return;
    const { error: err } = await supabase.from('lesson_audio').delete().eq('key', item.key);
    if (err) {
      setError('Silinemedi.');
      return;
    }
    onDeleted(item.key);
  };

  // Klavye (bilgisayar): Boşluk = kayıt başlat/durdur, Enter = kaydet, ← → = önceki/sonraki.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      if (spotOpen) return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (phase === 'recording') stopRecording();
        else startRecording();
      } else if (e.key === 'Enter' && phase === 'review') {
        e.preventDefault();
        save();
      } else if (e.key === 'ArrowRight') go(idx + 1);
      else if (e.key === 'ArrowLeft') go(idx - 1);
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const done = items.filter((i) => rows[i.key]).length;
  const lessonTitles = useMemo(() => new Map(unit.lessons.map((l) => [l.id, l.title])), [unit]);

  return (
    <div
      role="dialog"
      aria-label="Ses kaydı"
      className="fixed inset-0 z-[70] bg-[#FAF7F2] flex flex-col"
      data-audio-recorder
    >
      <div className="shrink-0 bg-white border-b border-slate-200">
        <div className="max-w-2xl mx-auto w-full px-3 sm:px-6 py-3 flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-black text-slate-900 truncate">{unit.title}</div>
            <div className="h-2 mt-1 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${items.length ? Math.round((done / items.length) * 100) : 0}%` }}
              />
            </div>
          </div>
          <span className="text-xs font-extrabold text-slate-600 whitespace-nowrap">
            {done} / {items.length} kayıtlı
          </span>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-700">
              <input
                type="checkbox"
                checked={onlyMissing}
                onChange={(e) => {
                  setOnlyMissing(e.target.checked);
                  setIdx(0);
                  releaseTake();
                  setPhase('idle');
                }}
              />
              Yalnız kaydı olmayanlar
            </label>
            <button
              type="button"
              onClick={() => setShowList((v) => !v)}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-slate-700"
            >
              {showList ? 'Listeyi gizle' : 'Tüm liste'}
            </button>
          </div>

          {showList && (
            <div className="flex flex-wrap gap-1.5" data-audio-list>
              {list.map((it, i) => (
                <button
                  key={it.key}
                  type="button"
                  onClick={() => {
                    go(i);
                    setShowList(false);
                  }}
                  className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${
                    i === idx ? 'border-brand-600 ring-2 ring-brand-200' : 'border-slate-200'
                  } ${rows[it.key] ? 'bg-emerald-50 text-emerald-800' : 'bg-white text-slate-700'}`}
                >
                  {rows[it.key] ? '✓ ' : ''}
                  <VoiceMark item={it} compact /> {it.text}
                </button>
              ))}
            </div>
          )}

          {!item ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center text-sm font-extrabold text-emerald-800">
              Bu ünitede kaydı olmayan kelime ya da cümle kalmadı. 🎉
            </div>
          ) : (
            <div className="p-5 sm:p-7 rounded-3xl bg-white border-2 border-slate-200 space-y-5 text-center">
              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <span>{KIND_LABEL[item.kind]}</span>
                <span>
                  {Math.min(idx, list.length - 1) + 1} / {list.length}
                </span>
              </div>
              <div className="flex flex-col items-center gap-1" data-audio-voice>
                <VoiceMark item={item} />
                {voiceNote(itemVoice(item)) && (
                  <span className="text-[11px] font-semibold text-slate-500">{voiceNote(itemVoice(item))}</span>
                )}
              </div>
              <div
                className={`font-black text-slate-900 break-words ${
                  item.kind === 'letter' ? 'text-7xl' : item.kind === 'word' ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl leading-snug'
                }`}
                data-audio-text
              >
                <bdi>{item.kind === 'letter' ? `${item.text} ${item.text.toLowerCase()}` : item.text}</bdi>
              </div>
              {item.lessons.length > 0 && (
                <div className="text-xs font-semibold text-slate-500">
                  {item.lessons.map((id) => lessonTitles.get(id) || id).join(' · ')}
                </div>
              )}
              <SpotList unit={unit} item={item} rows={rows} lessonTitles={lessonTitles} onOpen={setSpotOpen} />

              <div className="flex items-center justify-center gap-2 text-xs font-extrabold">
                {existing ? (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <Check className="inline w-3.5 h-3.5 me-1" />
                    Kayıtlı
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 border border-slate-200">
                    Henüz kayıt yok
                  </span>
                )}
                {existing && phase === 'idle' && (
                  <>
                    <button
                      type="button"
                      onClick={() => playAudioUrl(existing.url)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Kayıtlıyı dinle
                    </button>
                    <button
                      type="button"
                      onClick={remove}
                      aria-label="Sesi sil"
                      title="Sesi sil"
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white text-rose-700 border border-rose-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col items-center gap-3 pt-1">
                {phase === 'recording' ? (
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="w-24 h-24 rounded-full bg-rose-600 text-white flex flex-col items-center justify-center shadow-lg animate-pulse"
                    aria-label="Kaydı durdur"
                  >
                    <Square className="w-8 h-8 fill-white" />
                    <span className="text-xs font-black mt-1">{seconds}s</span>
                  </button>
                ) : phase === 'review' || phase === 'saving' ? (
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => take && playAudioUrl(take.url)}
                      disabled={phase === 'saving'}
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-extrabold border-b-4 border-sky-700 disabled:opacity-50"
                    >
                      <Play className="w-4 h-4" /> Dinle
                    </button>
                    <button
                      type="button"
                      onClick={startRecording}
                      disabled={phase === 'saving'}
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white border-2 border-b-4 border-slate-300 text-slate-800 text-sm font-extrabold disabled:opacity-50"
                    >
                      <RotateCcw className="w-4 h-4" /> Yeniden kaydet
                    </button>
                    <button
                      type="button"
                      onClick={save}
                      disabled={phase === 'saving'}
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold border-b-4 border-emerald-800 disabled:opacity-60"
                    >
                      {phase === 'saving' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                      Kaydet ve sonraki
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="w-24 h-24 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex flex-col items-center justify-center shadow-lg border-b-[6px] border-rose-700"
                    aria-label="Kayda başla"
                  >
                    <Mic className="w-9 h-9" />
                    <span className="text-[11px] font-black mt-0.5">Kayıt</span>
                  </button>
                )}
                <p className="text-xs text-slate-500">
                  {phase === 'recording'
                    ? `Oku, bitince durdur (en çok ${MAX_SECONDS} saniye).`
                    : phase === 'review'
                    ? 'Dinle; beğendiysen kaydet, beğenmediysen yeniden kaydet.'
                    : 'Kayıt düğmesine bas ve yazılanı oku.'}
                </p>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">{error}</div>
              )}
            </div>
          )}

          {spotOpen && (
            <AudioSpotDialog
              spot={spotOpen}
              onClose={() => {
                setSpotOpen(null);
                if (onSpotsChanged) onSpotsChanged();
              }}
            />
          )}

          <p className="hidden sm:block text-center text-[11px] text-slate-400">
            Klavye: Boşluk = kayıt / durdur · Enter = kaydet · ← → = önceki / sonraki · Esc = kapat
          </p>
        </div>
      </div>

      <div className="shrink-0 bg-white border-t-2 border-slate-200 kk-safe-bottom">
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => go(idx - 1)}
            disabled={idx <= 0 || phase === 'recording' || phase === 'saving'}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-extrabold disabled:opacity-40"
          >
            <ArrowLeft className="w-4 h-4" /> Önceki
          </button>
          <button
            type="button"
            onClick={() => go(idx + 1)}
            disabled={idx >= list.length - 1 || phase === 'recording' || phase === 'saving'}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-extrabold disabled:opacity-40"
          >
            Sonraki <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Qutiya li /reveber ----------
export default function LessonAudioAdmin({ textVersion = 0 }) {
  const { rows, setRows, load, error } = useLessonAudioRows();
  const units = useMemo(
    () =>
      LEARN_PATH_UNITS.map((u) => {
        const local = localizeUnit(u, 'KU');
        return { unit: local, items: collectUnitAudioItems(local) };
      }),
    // Guhertinên nivîsan ên rêveber (site_translations) jî tê de ne.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [textVersion]
  );
  const [openId, setOpenId] = useState(null);
  const open = units.find((u) => u.unit.id === openId);
  const canRecord = supported();

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('kk-lesson-open');
    return () => document.body.classList.remove('kk-lesson-open');
  }, [open]);

  const total = units.reduce((n, u) => n + u.items.length, 0);
  const recorded = units.reduce((n, u) => n + u.items.filter((i) => rows[i.key]).length, 0);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3" id="deng" data-lesson-audio-admin>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
          <Mic className="w-4 h-4 text-brand-700" />
          Dengên dersan · Ders sesleri
        </h2>
        <span className="text-xs font-extrabold text-slate-600">
          {recorded} / {total} kayıtlı
        </span>
      </div>
      <p className="text-xs text-slate-600">
        Ünite seç, her kelime ve cümleyi sırayla kendi sesinle kaydet. Kaydedilen ses derste o kelimenin ya da
        cümlenin yanında hoparlör düğmesiyle çalar; kaydı olmayan yerde düğme görünmez.
      </p>
      <p className="text-xs text-slate-600">
        <b>-m-</b> kadın sesi, <b>-n-</b> erkek sesi, <b>-nêtar-</b> fark etmez. İşaret, satırı derste kimin
        söylediğine göre konur.
      </p>
      <p className="text-xs text-slate-600">
        Aynı satırı derste hem kadın hem erkek söylüyorsa, kelimenin altındaki “Derste geçtiği yerler” listesinden ya
        da derste “Nivîsan biguherîne” açıkken hoparlöre tıklayarak <b>sadece o yere</b> ayrı ses kaydedebilirsin.
        Diğer yerler değişmez.
      </p>
      {!canRecord && (
        <p className="text-xs font-bold text-rose-700">
          Bu tarayıcı ses kaydını desteklemiyor. Telefonda Safari ya da Chrome, bilgisayarda Chrome, Edge ya da
          Firefox kullan.
        </p>
      )}
      {error && <p className="text-xs font-bold text-rose-700">{error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {units.map(({ unit, items }) => {
          const c = countAudioItems(items);
          const have = items.filter((i) => rows[i.key]).length;
          const ownSpots = Object.keys(rows).filter((k) => k.startsWith(`yer:${unit.id}.`)).length;
          return (
            <button
              key={unit.id}
              type="button"
              disabled={!canRecord}
              onClick={() => setOpenId(unit.id)}
              data-audio-unit={unit.id}
              className="text-start p-3 rounded-xl border-2 border-b-4 border-slate-200 hover:bg-slate-50 disabled:opacity-60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-black text-slate-900">{unit.title}</span>
                <span
                  className={`text-xs font-extrabold ${have === items.length && items.length ? 'text-emerald-700' : 'text-slate-500'}`}
                >
                  {have} / {items.length}
                </span>
              </div>
              <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                {[c.letter ? `${c.letter} harf` : '', c.word ? `${c.word} kelime` : '', c.sentence ? `${c.sentence} cümle` : '']
                  .filter(Boolean)
                  .join(' · ')}
              </div>
              <div className="text-[11px] font-bold text-slate-500 mt-0.5" data-audio-voice-count>
                -m- {c.m} · -n- {c.n} · -nêtar- {c.netar}
              </div>
              {ownSpots > 0 && (
                <div className="text-[11px] font-bold text-amber-700 mt-0.5" data-audio-spot-count>
                  {ownSpots} yere özel kayıt
                </div>
              )}
            </button>
          );
        })}
      </div>
      {open && (
        <Recorder
          unit={open.unit}
          items={open.items}
          rows={rows}
          onSaved={(row) =>
            setRows((prev) => {
              const next = { ...prev, [row.key]: row };
              setAudioMap(Object.values(next));
              return next;
            })
          }
          onDeleted={(key) =>
            setRows((prev) => {
              const next = { ...prev };
              delete next[key];
              setAudioMap(Object.values(next));
              return next;
            })
          }
          onSpotsChanged={load}
          onClose={() => {
            setOpenId(null);
            loadLessonAudio(supabase, { force: true });
          }}
        />
      )}
    </div>
  );
}


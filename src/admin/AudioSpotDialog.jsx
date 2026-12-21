import React, { useEffect, useState } from 'react';
import { Check, Loader2, Mic, Play, RotateCcw, Square, Undo2, Volume2, X } from 'lucide-react';
import { supabase } from '../supabaseClient';
import {
  audioTextFor,
  dropAudioKey,
  getAudioMap,
  playAudioUrl,
  putAudioRow,
  sharedAudioKey,
  spotVoice,
  subscribeAudio
} from '../learnPath/audio';
import CHARACTERS from '../learnPath/characters';
import { MAX_SECONDS, recorderSupported, useVoiceRecorder } from './useVoiceRecorder';

// Pencereya rêveber: dengê TENÊ vî cihî di dersê de tomar dike an diguherîne.
// Tomar bi mifteya cihê (yer:…) tê nivîsandin; dengê hevpar ê nivîsê û cihên din
// ên heman peyv/hevokê naguherin. Ji vir tomarek nayê jêbirin, tenê tomara vî cihî
// dikare were rakirin da ku cih dîsa dengê hevpar lê bide.

const VOICE_TEXT = {
  m: { mark: '-m-', label: 'Kadın sesi', cls: 'bg-rose-50 text-rose-800 border-rose-200' },
  n: { mark: '-n-', label: 'Erkek sesi', cls: 'bg-sky-50 text-sky-800 border-sky-200' },
  netar: { mark: '-nêtar-', label: 'Fark etmez', cls: 'bg-slate-50 text-slate-700 border-slate-200' }
};

export default function AudioSpotDialog({ spot, onClose }) {
  const [, setTick] = useState(0);
  useEffect(() => subscribeAudio(() => setTick((n) => n + 1)), []);
  const rec = useVoiceRecorder();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const map = getAudioMap();
  const sharedKey = sharedAudioKey(spot.text, { letter: !!spot.letter });
  const ownUrl = map[spot.key] || null;
  const sharedUrl = (sharedKey && map[sharedKey]) || null;
  const ownText = ownUrl ? audioTextFor(spot.key) : '';
  const staleText = ownText && ownText.trim() !== String(spot.text).trim();
  const v = spotVoice(spot);
  const vs = VOICE_TEXT[v.voice];
  const who = spot.who && CHARACTERS[spot.who] ? CHARACTERS[spot.who].name : '';
  const canRecord = recorderSupported();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && rec.phase !== 'recording' && rec.phase !== 'saving') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const save = async () => {
    setMsg('');
    const row = await rec.save({ key: spot.key, text: spot.text, unitId: spot.unitId });
    if (row) {
      putAudioRow(row);
      setMsg('Kaydedildi. Bu ses artık sadece bu yerde çalıyor.');
    }
  };

  const reset = async () => {
    if (!ownUrl || busy) return;
    if (
      !window.confirm(
        'Bu yere özel kaydı kaldırıp ortak kayda dönmek istiyor musun? Ortak kayıt ve başka yerler değişmez.'
      )
    )
      return;
    setBusy(true);
    setMsg('');
    const { error } = await supabase.from('lesson_audio').delete().eq('key', spot.key);
    setBusy(false);
    if (error) {
      rec.setError('Kaldırılamadı.');
      return;
    }
    dropAudioKey(spot.key);
    setMsg(sharedUrl ? 'Bu yer yine ortak kaydı çalıyor.' : 'Bu yerde artık ses yok.');
  };

  const locked = rec.phase === 'recording' || rec.phase === 'saving';

  return (
    <div
      data-kk-editor="1"
      data-audio-spot-dialog
      role="dialog"
      aria-label="Bu yerin sesi"
      className="fixed inset-0 z-[210] bg-slate-900/50 flex items-end sm:items-center justify-center p-3"
      onClick={() => !locked && onClose()}
    >
      <div
        dir="ltr"
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-4 sm:p-5 space-y-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Mic className="w-4 h-4" /> Bu yerin sesi
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={locked}
            className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-40"
            aria-label="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="text-center space-y-2">
          <div className="text-2xl sm:text-3xl font-black text-slate-900 break-words" data-audio-spot-text>
            <bdi>{spot.text}</bdi>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs">
            <span
              data-voice={v.voice}
              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border font-black ${vs.cls}`}
            >
              {vs.mark} <span className="font-bold">{vs.label}</span>
            </span>
            {who && <span className="font-semibold text-slate-500">Söyleyen: {who}</span>}
          </div>
        </div>

        <p className="text-xs text-slate-600">
          Burada kaydettiğin ses <b>sadece bu yerde</b> çalar. Aynı kelime ya da cümle başka satırlarda, derslerde
          ve ünitelerde eski sesiyle kalır.
        </p>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs" data-audio-spot-state>
          <div className="flex items-center justify-between gap-2">
            <span className="font-extrabold text-slate-700">
              {ownUrl ? 'Bu yere özel kayıt var' : sharedUrl ? 'Şimdi ortak kayıt çalıyor' : 'Bu yerde henüz ses yok'}
            </span>
            {(ownUrl || sharedUrl) && (
              <button
                type="button"
                disabled={locked}
                onClick={() => playAudioUrl(ownUrl || sharedUrl)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 font-extrabold disabled:opacity-50"
              >
                <Volume2 className="w-3.5 h-3.5" /> Dinle
              </button>
            )}
          </div>
          {ownUrl && sharedUrl && (
            <div className="flex items-center justify-between gap-2 text-slate-500">
              <span>Ortak kayıt (başka yerlerde çalan)</span>
              <button
                type="button"
                disabled={locked}
                onClick={() => playAudioUrl(sharedUrl)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-slate-200 font-bold disabled:opacity-50"
              >
                <Volume2 className="w-3 h-3" /> Dinle
              </button>
            </div>
          )}
          {staleText && (
            <p className="font-bold text-amber-700">
              Bu kayıt metin değişmeden önce yapılmış: “{ownText}”. Yeniden kaydetmek isteyebilirsin.
            </p>
          )}
        </div>

        {!canRecord ? (
          <p className="text-xs font-bold text-rose-700">
            Bu tarayıcı ses kaydını desteklemiyor. Telefonda Safari ya da Chrome, bilgisayarda Chrome, Edge ya da
            Firefox kullan.
          </p>
        ) : (
          <div className="flex flex-col items-center gap-3">
            {rec.phase === 'recording' ? (
              <button
                type="button"
                onClick={rec.stop}
                className="w-20 h-20 rounded-full bg-rose-600 text-white flex flex-col items-center justify-center shadow-lg animate-pulse"
                aria-label="Kaydı durdur"
              >
                <Square className="w-7 h-7 fill-white" />
                <span className="text-xs font-black mt-1">{rec.seconds}s</span>
              </button>
            ) : rec.phase === 'review' || rec.phase === 'saving' ? (
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={rec.playTake}
                  disabled={rec.phase === 'saving'}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-extrabold border-b-4 border-sky-700 disabled:opacity-50"
                >
                  <Play className="w-4 h-4" /> Dinle
                </button>
                <button
                  type="button"
                  onClick={rec.start}
                  disabled={rec.phase === 'saving'}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white border-2 border-b-4 border-slate-300 text-slate-800 text-sm font-extrabold disabled:opacity-50"
                >
                  <RotateCcw className="w-4 h-4" /> Yeniden kaydet
                </button>
                <button
                  type="button"
                  onClick={save}
                  disabled={rec.phase === 'saving'}
                  data-audio-spot-save
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold border-b-4 border-emerald-800 disabled:opacity-60"
                >
                  {rec.phase === 'saving' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                  Bu yere kaydet
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={rec.start}
                className="w-20 h-20 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex flex-col items-center justify-center shadow-lg border-b-[6px] border-rose-700"
                aria-label="Kayda başla"
              >
                <Mic className="w-8 h-8" />
                <span className="text-[11px] font-black mt-0.5">Kayıt</span>
              </button>
            )}
            <p className="text-xs text-slate-500 text-center">
              {rec.phase === 'recording'
                ? `Oku, bitince durdur (en çok ${MAX_SECONDS} saniye).`
                : rec.phase === 'review'
                ? 'Dinle; beğendiysen bu yere kaydet, beğenmediysen yeniden kaydet.'
                : 'Kayıt düğmesine bas ve yazılanı oku.'}
            </p>
          </div>
        )}

        {ownUrl && !locked && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={reset}
              disabled={busy}
              data-audio-spot-reset
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-extrabold disabled:opacity-50"
            >
              <Undo2 className="w-3.5 h-3.5" /> Ortak kayda dön
            </button>
          </div>
        )}

        {rec.error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">{rec.error}</div>
        )}
        {msg && !rec.error && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold" data-audio-spot-msg>
            {msg}
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { supabase } from '../supabaseClient';
import { uploadToR2 } from '../r2Upload';
import { playAudioUrl, stopAudio } from '../learnPath/audio';
import { audioFileSlug, extForMime, pickRecorderMime } from './audioFile';

// Tomarkirina dengê bi mîkrofonê (ji bo pencereya dengê cihekî di dersê de).
// phase: idle | recording | review | saving

export const MAX_SECONDS = 15;

export const recorderSupported = () =>
  typeof window !== 'undefined' &&
  typeof MediaRecorder !== 'undefined' &&
  !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);

export function useVoiceRecorder() {
  const [phase, setPhase] = useState('idle');
  const [take, setTake] = useState(null); // { blob, url, mime, ms }
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState(0);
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

  const start = async () => {
    if (phase === 'recording' || phase === 'saving') return;
    setError('');
    stopAudio();
    releaseTake();
    let stream;
    try {
      const live = streamRef.current && streamRef.current.getTracks().some((tr) => tr.readyState === 'live');
      stream = live
        ? streamRef.current
        : await navigator.mediaDevices.getUserMedia({
            audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
          });
      streamRef.current = stream;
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

  const stop = () => {
    const rec = recRef.current;
    if (rec && rec.state === 'recording') rec.stop();
  };

  // Tomarê li R2 bar dike û rêza tabloyê dinivîse. Encam: rêza ku hat nivîsandin.
  const save = async ({ key, text, unitId }) => {
    if (!take || phase === 'saving') return null;
    setPhase('saving');
    setError('');
    try {
      const { data } = await supabase.auth.getSession();
      const token = data?.session?.access_token;
      if (!token) throw new Error('Oturum bulunamadı, tekrar giriş yap.');
      const ext = extForMime(take.mime);
      const file = new File([take.blob], `${unitId || 'ders'}-yer-${audioFileSlug(text)}.${ext}`, {
        type: take.mime.split(';')[0]
      });
      const url = await uploadToR2(file, 'ses', token);
      const row = {
        key,
        text,
        url,
        mime: take.mime.slice(0, 80),
        duration_ms: Math.min(60000, Math.max(0, Math.round(take.ms))),
        size_bytes: take.blob.size,
        unit_id: unitId || null,
        updated_at: new Date().toISOString()
      };
      const { error: err } = await supabase.from('lesson_audio').upsert(row, { onConflict: 'key' });
      if (err) throw new Error('Ses yüklendi ama tabloya yazılamadı.');
      releaseTake();
      setPhase('idle');
      return row;
    } catch (e) {
      setPhase('review');
      setError(e?.message || 'Kaydedilemedi.');
      return null;
    }
  };

  return { phase, take, error, setError, seconds, start, stop, save, playTake: () => take && playAudioUrl(take.url) };
}

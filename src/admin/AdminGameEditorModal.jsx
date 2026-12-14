import React, { useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { supabase } from '../supabaseClient';

// Rêveber: guherandina lîstikekê. Tenê ji bo rêveberan, ji ber vê yekê cuda tê barkirin.
export default function AdminGameEditorModal({ exercise, onClose, onSaved, onUploadImage }) {
  const [unitTitle, setUnitTitle] = useState(exercise?.unit_title || '');
  const [exerciseType, setExerciseType] = useState(
    exercise?.exercise_type || 'match'
  );
  const [questionText, setQuestionText] = useState(
    exercise?.question_text || ''
  );
  const [optionsRaw, setOptionsRaw] = useState(
    Array.isArray(exercise?.options) ? exercise.options.join('\n') : ''
  );
  const [correctAnswer, setCorrectAnswer] = useState(
    exercise?.correct_answer || ''
  );
  const [explanation, setExplanation] = useState(exercise?.explanation || '');
  const [imageUrl, setImageUrl] = useState(exercise?.image_url || '');
  const [audioUrl, setAudioUrl] = useState(exercise?.audio_url || '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setUnitTitle(exercise?.unit_title || '');
    setExerciseType(exercise?.exercise_type || 'match');
    setQuestionText(exercise?.question_text || '');
    setOptionsRaw(
      Array.isArray(exercise?.options) ? exercise.options.join('\n') : ''
    );
    setCorrectAnswer(exercise?.correct_answer || '');
    setExplanation(exercise?.explanation || '');
    setImageUrl(exercise?.image_url || '');
    setAudioUrl(exercise?.audio_url || '');
    setErrorMsg('');
  }, [exercise]);

  if (!exercise) return null;

  const handleImagePick = async (e) => {
    const file = e.target.files?.[0];
    if (!file || typeof onUploadImage !== 'function') return;
    setUploading(true);
    setErrorMsg('');
    try {
      const url = await onUploadImage(file, 'exercises');
      if (url) setImageUrl(url);
    } catch (err) {
      setErrorMsg('Wêne nehat barkirin: ' + (err?.message || 'Xeletiya nediyar'));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    try {
      const parsedOptions = optionsRaw
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const payload = {
        unit_title: unitTitle.trim(),
        exercise_type: exerciseType,
        question_text: questionText.trim(),
        options: parsedOptions,
        correct_answer: correctAnswer.trim(),
        explanation: explanation.trim(),
        image_url: imageUrl.trim(),
        audio_url: audioUrl.trim()
      };

      const { error } = await supabase
        .from('kurmanci_exercises')
        .update(payload)
        .eq('id', exercise.id);

      if (error) throw error;
      if (typeof onSaved === 'function') await onSaved();
      onClose();
    } catch (err) {
      setErrorMsg('Tomarkirin bi ser neket: ' + (err?.message || 'Xeletiya nediyar'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-extrabold text-slate-900">
            Lîstikê Biguherîne (Admin Formu — #{exercise.id})
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div>
            <label htmlFor="kk-admingameeditormodal-1" className="block text-xs font-bold text-slate-700 mb-1">
              Navê Lîstikê / Qonaxê
            </label>
            <input id="kk-admingameeditormodal-1"
              type="text"
              required
              value={unitTitle}
              onChange={(e) => setUnitTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label htmlFor="kk-admingameeditormodal-2" className="block text-xs font-bold text-slate-700 mb-1">
              Cureyê Lîstikê
            </label>
            <select id="kk-admingameeditormodal-2"
              value={exerciseType}
              onChange={(e) => setExerciseType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            >
              <option value="match">Hevberkirin (Match)</option>
              <option value="first_letter">Tîpa Pêşîn Bibîne (First Letter)</option>
              <option value="memory">Lîstika Bîrê (Memory Cards)</option>
              <option value="missing_letter">Tîpa Kêm Dagire (Missing Letter)</option>
              <option value="choice">Hilbijartin (Choice)</option>
              <option value="sentence">Hevok (Sentence)</option>
              <option value="fill">Valahî Dagirtin (Fill)</option>
              <option value="image">Wêne (Image)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="kk-admingameeditormodal-3" className="block text-xs font-bold text-slate-700 mb-1">
              Sernav / Pirs
            </label>
            <input id="kk-admingameeditormodal-3"
              type="text"
              required
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="kk-admingameeditormodal-4" className="block text-xs font-bold text-slate-700 mb-1">
              Vebijêrk / Peyv=Wêne / Tîp=Peyv / Îndeks (Her rêzek yek)
            </label>
            <textarea id="kk-admingameeditormodal-4"
              rows={4}
              value={optionsRaw}
              onChange={(e) => setOptionsRaw(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label htmlFor="kk-admingameeditormodal-5" className="block text-xs font-bold text-slate-700 mb-1">
              Bersiva Rast
            </label>
            <input id="kk-admingameeditormodal-5"
              type="text"
              required
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label htmlFor="kk-game-image" className="block text-xs font-bold text-slate-700 mb-1">
              Wêne (Ji Komputerê)
            </label>
            <div className="flex gap-2">
              <input
                id="kk-game-image"
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <label className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? '...' : 'Wêne'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImagePick}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="kk-admingameeditormodal-6" className="block text-xs font-bold text-slate-700 mb-1">
              Deng (Audio URL)
            </label>
            <input id="kk-admingameeditormodal-6"
              type="text"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label htmlFor="kk-admingameeditormodal-7" className="block text-xs font-bold text-slate-700 mb-1">
              Peyva Armanc / Ravekirin
            </label>
            <input id="kk-admingameeditormodal-7"
              type="text"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
            >
              Betal Bike
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold"
            >
              {saving ? 'Tê tomarkirin...' : 'Guherandinê Tomar Bike'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

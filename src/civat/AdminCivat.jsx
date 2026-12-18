import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Ban, Check, ExternalLink, Flag, Pause, Play, RefreshCw, Trash2, UserMinus, X } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { fillText } from '../home/siteText';
import { formatChatTime } from '../chat/ChatWidget';

// Qutiya Civatê li /reveber: daxwazên tevlêbûnê, endam, peyamên ragihandî,
// rawestandina odeyê. Tenê rêveber dikare van tabloyan bixwîne û biguherîne (RLS).

const MEMBER_COLS = 'id, display_name, intro, lang, status, created_at, requested_at, decided_at, last_seen_at';

function Btn({ onClick, children, tone = 'plain', disabled }) {
  const tones = {
    plain: 'bg-slate-100 hover:bg-slate-200 text-slate-800',
    good: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    bad: 'bg-white border border-rose-300 text-rose-700 hover:bg-rose-50'
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-extrabold disabled:opacity-50 ${tones[tone]}`}
    >
      {children}
    </button>
  );
}

export default function AdminCivat({ t, lang, onOpenRoom }) {
  const [members, setMembers] = useState([]);
  const [reports, setReports] = useState([]);
  const [paused, setPaused] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const [m, r, s] = await Promise.all([
      supabase.from('civat_members').select(MEMBER_COLS).order('requested_at', { ascending: false }).limit(500),
      supabase
        .from('civat_reports')
        .select('id, message_id, created_at, civat_messages(id, body, created_at, member_id, civat_members(display_name))')
        .order('created_at', { ascending: false })
        .limit(200),
      supabase.from('civat_settings').select('paused').eq('id', 1).maybeSingle()
    ]);
    if (m.error || r.error) {
      setError(t.civat_admin_error);
      return;
    }
    setError('');
    setMembers(m.data || []);
    setReports(r.data || []);
    if (s.data) setPaused(!!s.data.paused);
  }, [t.civat_admin_error]);

  useEffect(() => {
    load();
    const id = setInterval(() => !document.hidden && load(), 30000);
    return () => clearInterval(id);
  }, [load]);

  const run = async (fn) => {
    if (busy) return;
    setBusy(true);
    const { error: err } = await fn();
    setBusy(false);
    if (err) setError(t.civat_admin_error);
    load();
  };

  const setStatus = (id, status) =>
    run(() => supabase.from('civat_members').update({ status, decided_at: new Date().toISOString() }).eq('id', id));

  const removeMember = (id) => {
    if (!window.confirm(t.civat_admin_remove_confirm)) return;
    run(() => supabase.from('civat_members').delete().eq('id', id));
  };

  const deleteMessage = (messageId) => {
    if (!window.confirm(t.civat_admin_delete_confirm)) return;
    run(() => supabase.from('civat_messages').delete().eq('id', messageId));
  };

  const dismissReports = (messageId) => run(() => supabase.from('civat_reports').delete().eq('message_id', messageId));

  const togglePause = () =>
    run(() => supabase.from('civat_settings').update({ paused: !paused, updated_at: new Date().toISOString() }).eq('id', 1));

  const groups = useMemo(() => {
    const by = { pending: [], approved: [], blocked: [], rejected: [] };
    members.forEach((m) => by[m.status] && by[m.status].push(m));
    by.pending.sort((a, b) => String(a.requested_at).localeCompare(String(b.requested_at)));
    by.approved.sort((a, b) => a.display_name.localeCompare(b.display_name));
    return by;
  }, [members]);

  // Ragihandinan li gorî peyamê kom bike.
  const reportGroups = useMemo(() => {
    const map = new Map();
    reports.forEach((r) => {
      if (!r.civat_messages) return;
      const g = map.get(r.message_id) || { message: r.civat_messages, count: 0 };
      g.count += 1;
      map.set(r.message_id, g);
    });
    return Array.from(map.values());
  }, [reports]);

  const time = (iso) => (iso ? formatChatTime(iso, lang) : '');

  return (
    <section id="civat" className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-black text-slate-900">
            {t.civat_admin_title}
            {groups.pending.length > 0 && (
              <span className="ms-2 px-2 py-0.5 rounded-full bg-sun-400 text-ink text-xs font-black">
                {fillText(t.civat_admin_new, { n: groups.pending.length })}
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-700">{t.civat_admin_intro}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Btn onClick={onOpenRoom}>
            <ExternalLink className="w-3.5 h-3.5" />
            {t.civat_admin_open_room}
          </Btn>
          <Btn onClick={togglePause} disabled={busy} tone={paused ? 'good' : 'plain'}>
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            {paused ? t.civat_admin_resume : t.civat_admin_pause}
          </Btn>
          <Btn onClick={load}>
            <RefreshCw className="w-3.5 h-3.5" />
            {t.civat_admin_refresh}
          </Btn>
        </div>
      </div>

      {paused && <p className="text-xs font-bold text-rose-700">{t.civat_admin_paused_note}</p>}
      {error && <p className="text-xs font-bold text-rose-700">{error}</p>}

      <div className="space-y-2">
        <h3 className="text-xs font-black text-slate-900">{t.civat_admin_pending}</h3>
        {groups.pending.length === 0 && <p className="text-xs text-slate-600">{t.civat_admin_none}</p>}
        {groups.pending.map((m) => (
          <div key={m.id} className="p-3 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-extrabold text-slate-900">{m.display_name}</span>
              <span className="text-[11px] text-slate-600">
                {m.lang} · {time(m.requested_at)}
              </span>
            </div>
            {m.intro && <p className="text-xs text-slate-800 whitespace-pre-wrap break-words">{m.intro}</p>}
            <div className="flex flex-wrap gap-2">
              <Btn tone="good" disabled={busy} onClick={() => setStatus(m.id, 'approved')}>
                <Check className="w-3.5 h-3.5" />
                {t.civat_admin_approve}
              </Btn>
              <Btn tone="bad" disabled={busy} onClick={() => setStatus(m.id, 'rejected')}>
                <X className="w-3.5 h-3.5" />
                {t.civat_admin_reject}
              </Btn>
              <Btn tone="bad" disabled={busy} onClick={() => setStatus(m.id, 'blocked')}>
                <Ban className="w-3.5 h-3.5" />
                {t.civat_admin_block}
              </Btn>
            </div>
          </div>
        ))}
      </div>

      {reportGroups.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-black text-slate-900">{t.civat_admin_reports}</h3>
          {reportGroups.map(({ message, count }) => (
            <div key={message.id} className="p-3 rounded-xl border border-rose-200 bg-rose-50/40 space-y-1.5">
              <div className="flex flex-wrap items-baseline gap-2 text-[11px] text-slate-700">
                <Flag className="w-3.5 h-3.5 text-rose-700 self-center" />
                <span className="font-extrabold text-slate-900">
                  {message.civat_members ? message.civat_members.display_name : t.civat_admin_name}
                </span>
                <span>{time(message.created_at)}</span>
                <span className="font-bold text-rose-700">{fillText(t.civat_admin_reported_by, { n: count })}</span>
              </div>
              <p className="text-xs text-slate-900 whitespace-pre-wrap break-words">{message.body}</p>
              <div className="flex flex-wrap gap-2">
                <Btn tone="bad" disabled={busy} onClick={() => deleteMessage(message.id)}>
                  <Trash2 className="w-3.5 h-3.5" />
                  {t.civat_admin_delete_msg}
                </Btn>
                <Btn disabled={busy} onClick={() => dismissReports(message.id)}>
                  {t.civat_admin_dismiss}
                </Btn>
                {message.member_id && (
                  <Btn tone="bad" disabled={busy} onClick={() => setStatus(message.member_id, 'blocked')}>
                    <Ban className="w-3.5 h-3.5" />
                    {t.civat_admin_block}
                  </Btn>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2">
        <h3 className="text-xs font-black text-slate-900">
          {t.civat_admin_members} ({groups.approved.length})
        </h3>
        {groups.approved.map((m) => (
          <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-1.5 border-b border-slate-100">
            <div className="min-w-0">
              <span className="font-bold text-sm text-slate-900">{m.display_name}</span>
              {m.last_seen_at && (
                <span className="ms-2 text-[11px] text-slate-600">
                  {fillText(t.civat_admin_last_seen, { t: time(m.last_seen_at) })}
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <Btn tone="bad" disabled={busy} onClick={() => setStatus(m.id, 'blocked')}>
                <Ban className="w-3.5 h-3.5" />
                {t.civat_admin_block}
              </Btn>
              <Btn tone="bad" disabled={busy} onClick={() => removeMember(m.id)}>
                <UserMinus className="w-3.5 h-3.5" />
                {t.civat_admin_remove}
              </Btn>
            </div>
          </div>
        ))}
      </div>

      {(groups.blocked.length > 0 || groups.rejected.length > 0) && (
        <details className="text-xs">
          <summary className="cursor-pointer font-black text-slate-900">
            {t.civat_admin_blocked_list} ({groups.blocked.length}) · {t.civat_admin_rejected_list} ({groups.rejected.length})
          </summary>
          <div className="pt-2 space-y-1.5">
            {[...groups.blocked, ...groups.rejected].map((m) => (
              <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-1 border-b border-slate-100">
                <span>
                  <span className="font-bold text-slate-900">{m.display_name}</span>
                  <span className="ms-2 text-slate-600">
                    {m.status === 'blocked' ? t.civat_admin_blocked_list : t.civat_admin_rejected_list} · {time(m.decided_at)}
                  </span>
                </span>
                <div className="flex gap-2">
                  <Btn tone="good" disabled={busy} onClick={() => setStatus(m.id, 'approved')}>
                    {m.status === 'blocked' ? t.civat_admin_unblock : t.civat_admin_approve}
                  </Btn>
                  <Btn tone="bad" disabled={busy} onClick={() => removeMember(m.id)}>
                    {t.civat_admin_remove}
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}

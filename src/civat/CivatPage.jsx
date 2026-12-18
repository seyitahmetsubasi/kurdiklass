import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Copy, Flag, KeyRound, LogOut, Send, Settings, Trash2, Users } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { fillText } from '../home/siteText';
import { PageHeader } from '../home/SiteChrome';
import { formatChatTime } from '../chat/ChatWidget';

// Civat (/civat): odeya axaftinê ya hevpar ji bo xwendekaran.
// Xwendekar bê hesab e: geroka wî kodeke veşartî (64 tîpên hex) di localStorage de
// digire. Bi wê kodê daxwaza tevlêbûnê dişîne; piştî ku rêveber qebûl bike, bi
// fonksiyonên civat_* odeyê dixwîne û dinivîse. Rêveber li vir rasterast bi
// tabloyan dixebite (RLS tenê destûrê dide rêveber).

export const CIVAT_TOKEN_KEY = 'kurdiklass_civat_token';
const MAX_LEN = 1000;
const POLL_MS = 5000;
const STATUS_POLL_MS = 20000;

export function isCivatToken(t) {
  return /^[0-9a-f]{64}$/.test(String(t || ''));
}

function readToken() {
  try {
    const t = localStorage.getItem(CIVAT_TOKEN_KEY) || '';
    return isCivatToken(t) ? t : '';
  } catch {
    return '';
  }
}

function saveToken(t) {
  try {
    if (t) localStorage.setItem(CIVAT_TOKEN_KEY, t);
    else localStorage.removeItem(CIVAT_TOKEN_KEY);
  } catch {}
}

function makeToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function civatErrorText(t, code) {
  const map = {
    rate: t.civat_err_rate,
    dup: t.civat_err_dup,
    no_links: t.civat_err_links,
    personal: t.civat_err_personal,
    bad_name: t.civat_err_name,
    name_taken: t.civat_err_name_taken,
    need_ok: t.civat_err_need_ok,
    too_long: t.civat_err_long,
    wait: t.civat_err_wait,
    busy: t.civat_err_busy,
    paused: t.civat_err_paused,
    blocked: t.civat_err_blocked
  };
  return map[code] || t.civat_err_generic;
}

// Rengekî sabît ji bo her navî, da ku peyamên kesan ji hev cuda bin.
const NAME_COLORS = ['text-brand-700', 'text-[#9A3412]', 'text-[#1D4ED8]', 'text-[#7E22CE]', 'text-[#0F766E]', 'text-[#B45309]'];
function nameColor(name) {
  let h = 0;
  for (const ch of String(name || '')) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return NAME_COLORS[h % NAME_COLORS.length];
}

function mergeMessages(prev, rows, deleted) {
  const gone = new Set(deleted || []);
  const byId = new Map(prev.filter((m) => !gone.has(m.id)).map((m) => [m.id, m]));
  rows.forEach((m) => {
    if (!gone.has(m.id)) byId.set(m.id, m);
  });
  return Array.from(byId.values()).sort((a, b) => a.id - b.id);
}

function Rules({ t }) {
  return (
    <section className="bg-white border border-sand rounded-2xl p-5 space-y-3">
      <h2 className="font-display font-black text-xl text-ink">{t.civat_rules_title}</h2>
      <ol className="list-decimal ps-5 space-y-1.5 text-[15px] text-ink">
        {[1, 2, 3, 4, 5].map((n) => (
          <li key={n}>{t[`civat_rule${n}`]}</li>
        ))}
      </ol>
    </section>
  );
}

function JoinForm({ t, lang, token, initialName = '', initialIntro = '', onDone, onHaveCode }) {
  const [name, setName] = useState(initialName);
  const [intro, setIntro] = useState(initialIntro);
  const [ageOk, setAgeOk] = useState(false);
  const [rulesOk, setRulesOk] = useState(false);
  const [hp, setHp] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError('');
    if (!ageOk || !rulesOk) {
      setError(t.civat_err_need_ok);
      return;
    }
    setBusy(true);
    const tok = token || makeToken();
    const { data, error: err } = await supabase.rpc('civat_join', {
      p_token: tok,
      p_name: name,
      p_intro: intro,
      p_lang: lang,
      p_hp: hp,
      p_age_ok: ageOk,
      p_rules_ok: rulesOk
    });
    setBusy(false);
    if (err || !data) {
      setError(t.civat_err_generic);
      return;
    }
    if (!data.ok) {
      setError(civatErrorText(t, data.error));
      return;
    }
    saveToken(tok);
    onDone(tok);
  };

  return (
    <form onSubmit={submit} className="bg-white border border-sand rounded-2xl p-5 space-y-4" noValidate>
      <div className="space-y-1">
        <h2 className="font-display font-black text-xl text-ink">{t.civat_join_title}</h2>
        <p className="text-[15px] text-muted">{t.civat_join_text}</p>
      </div>
      <label className="block space-y-1">
        <span className="text-sm font-bold text-ink">{t.civat_name}</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={30}
          required
          autoComplete="nickname"
          className="w-full h-12 px-3 rounded-xl border border-[#D9D0C3] text-base"
        />
        <span className="block text-xs text-muted">{t.civat_name_hint}</span>
      </label>
      <label className="block space-y-1">
        <span className="text-sm font-bold text-ink">{t.civat_intro}</span>
        <textarea
          value={intro}
          onChange={(e) => setIntro(e.target.value)}
          maxLength={300}
          rows={3}
          className="w-full px-3 py-2 rounded-xl border border-[#D9D0C3] text-base"
        />
        <span className="block text-xs text-muted">{t.civat_intro_hint}</span>
      </label>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={hp}
        onChange={(e) => setHp(e.target.value)}
        name="website"
        className="absolute -left-[9999px] w-px h-px opacity-0"
      />
      <label className="flex items-start gap-3 text-[15px] text-ink">
        <input type="checkbox" checked={ageOk} onChange={(e) => setAgeOk(e.target.checked)} className="mt-1 w-5 h-5 accent-brand-700" />
        <span>{t.civat_age_ok}</span>
      </label>
      <label className="flex items-start gap-3 text-[15px] text-ink">
        <input type="checkbox" checked={rulesOk} onChange={(e) => setRulesOk(e.target.checked)} className="mt-1 w-5 h-5 accent-brand-700" />
        <span>{t.civat_rules_ok}</span>
      </label>
      {error && (
        <p role="alert" className="text-sm font-bold text-kilim">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={busy}
          className="h-12 px-5 rounded-xl bg-brand-700 text-white font-extrabold disabled:opacity-60"
        >
          {busy ? t.civat_sending : t.civat_join_btn}
        </button>
        {onHaveCode && (
          <button type="button" onClick={onHaveCode} className="h-12 px-3 rounded-xl text-brand-700 font-bold underline">
            {t.civat_have_code}
          </button>
        )}
      </div>
    </form>
  );
}

function CodeForm({ t, onToken }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const c = code.trim().toLowerCase();
    setError('');
    if (!isCivatToken(c)) {
      setError(t.civat_code_bad);
      return;
    }
    setBusy(true);
    const { data } = await supabase.rpc('civat_me', { p_token: c });
    setBusy(false);
    if (!data || !data.ok || data.status === 'none') {
      setError(t.civat_code_bad);
      return;
    }
    saveToken(c);
    onToken(c);
  };
  return (
    <form onSubmit={submit} className="bg-white border border-sand rounded-2xl p-5 space-y-3">
      <h2 className="font-display font-black text-lg text-ink flex items-center gap-2">
        <KeyRound aria-hidden="true" className="w-5 h-5" />
        {t.civat_have_code}
      </h2>
      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder={t.civat_code_ph}
        aria-label={t.civat_code_ph}
        autoComplete="off"
        spellCheck={false}
        dir="ltr"
        className="w-full h-12 px-3 rounded-xl border border-[#D9D0C3] font-mono text-sm"
      />
      {error && (
        <p role="alert" className="text-sm font-bold text-kilim">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="h-11 px-4 rounded-xl bg-brand-700 text-white font-bold disabled:opacity-60">
        {t.civat_code_btn}
      </button>
    </form>
  );
}

function DeviceAndLeave({ t, token, onLeft }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };
  const leave = async () => {
    if (!window.confirm(t.civat_leave_confirm)) return;
    const { data } = await supabase.rpc('civat_leave', { p_token: token });
    if (data && data.ok) {
      saveToken('');
      onLeft();
    }
  };
  return (
    <details className="bg-white border border-sand rounded-2xl p-4 group">
      <summary className="cursor-pointer font-bold text-ink flex items-center gap-2 min-h-[32px]">
        <Settings aria-hidden="true" className="w-4 h-4" />
        {t.civat_settings}
      </summary>
      <div className="pt-3 space-y-4">
        <div className="space-y-2">
          <h3 className="font-bold text-ink">{t.civat_device_title}</h3>
          <p className="text-sm text-muted">{t.civat_device_text}</p>
          <div className="flex flex-wrap items-center gap-2">
            <code dir="ltr" className="px-2 py-1.5 rounded-lg bg-cream border border-sand text-xs break-all select-all">
              {token}
            </code>
            <button type="button" onClick={copy} className="h-10 px-3 rounded-xl border border-[#D9D0C3] font-bold text-sm inline-flex items-center gap-1.5">
              <Copy aria-hidden="true" className="w-4 h-4" />
              {copied ? t.civat_copied : t.civat_copy}
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={leave}
          className="h-10 px-3 rounded-xl border border-kilim text-kilim font-bold text-sm inline-flex items-center gap-1.5"
        >
          <LogOut aria-hidden="true" className="w-4 h-4 rtl:-scale-x-100" />
          {t.civat_leave}
        </button>
      </div>
    </details>
  );
}

function MessageList({ t, lang, messages, listRef, onReport, reported, onDelete, onLoadOlder, hasOlder }) {
  return (
    <div ref={listRef} className="flex-1 overflow-y-auto px-3 sm:px-4 py-3 space-y-2" aria-live="polite">
      {hasOlder && (
        <div className="flex justify-center">
          <button type="button" onClick={onLoadOlder} className="text-sm font-bold text-brand-700 underline px-2 py-1">
            {t.civat_load_older}
          </button>
        </div>
      )}
      {messages.length === 0 && <p className="text-center text-muted py-10">{t.civat_empty}</p>}
      {messages.map((m) => {
        const isAdminMsg = m.sender === 'admin';
        const name = isAdminMsg ? t.civat_admin_name : m.name;
        return (
          <div key={m.id} className={`flex ${m.mine ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] sm:max-w-[70%] rounded-2xl px-3 py-2 ${
                m.mine
                  ? 'bg-brand-700 text-white'
                  : isAdminMsg
                  ? 'bg-sun-100 border border-sun-400 text-ink'
                  : 'bg-white border border-sand text-ink'
              }`}
            >
              <div className="flex items-baseline gap-2 text-[12px] mb-0.5">
                <span className={`font-extrabold ${m.mine ? 'text-white' : isAdminMsg ? 'text-ink' : nameColor(name)}`}>
                  {m.mine ? t.civat_you : name}
                </span>
                <span className={m.mine ? 'text-brand-50' : 'text-muted'}>{formatChatTime(m.created_at, lang)}</span>
              </div>
              <p className="text-[15px] leading-snug whitespace-pre-wrap break-words">{m.body}</p>
              {(onReport && !m.mine && !isAdminMsg) || onDelete ? (
                <div className="flex justify-end gap-3 mt-1">
                  {onReport && !m.mine && !isAdminMsg && (
                    <button
                      type="button"
                      disabled={reported.has(m.id)}
                      onClick={() => onReport(m.id)}
                      className="text-[12px] font-bold text-muted inline-flex items-center gap-1 disabled:opacity-60"
                    >
                      <Flag aria-hidden="true" className="w-3.5 h-3.5" />
                      {reported.has(m.id) ? t.civat_reported : t.civat_report}
                    </button>
                  )}
                  {onDelete && (
                    <button
                      type="button"
                      onClick={() => onDelete(m.id)}
                      className={`text-[12px] font-bold inline-flex items-center gap-1 ${m.mine ? 'text-white' : 'text-kilim'}`}
                    >
                      <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                      {t.civat_admin_delete_msg}
                    </button>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Composer({ t, disabled, onSend }) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submit = async (e) => {
    if (e) e.preventDefault();
    const body = text.trim();
    if (!body || busy) return;
    setBusy(true);
    setError('');
    const err = await onSend(body);
    setBusy(false);
    if (err) setError(err);
    else setText('');
  };
  return (
    <form onSubmit={submit} className="border-t border-sand bg-white p-3 space-y-1.5">
      <div className="flex items-end gap-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              submit();
            }
          }}
          disabled={disabled}
          maxLength={MAX_LEN}
          rows={2}
          placeholder={t.civat_placeholder}
          aria-label={t.civat_placeholder}
          className="flex-1 resize-none px-3 py-2 rounded-xl border border-[#D9D0C3] text-[15px] disabled:bg-cream"
        />
        <button
          type="submit"
          disabled={disabled || busy || !text.trim()}
          className="h-11 px-3.5 rounded-xl bg-sun-400 text-ink font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50"
        >
          <Send aria-hidden="true" className="w-4 h-4 rtl:-scale-x-100" />
          <span className="hidden sm:inline">{busy ? t.civat_sending : t.civat_send}</span>
        </button>
      </div>
      <div className="flex justify-between gap-2 text-[11px] text-muted">
        <span role={error ? 'alert' : undefined} className={error ? 'font-bold text-kilim text-sm' : ''}>
          {error}
        </span>
        {text.length > MAX_LEN - 200 && <span>{MAX_LEN - text.length}</span>}
      </div>
    </form>
  );
}

function useStickToBottom(listRef, deps) {
  const atBottomRef = useRef(true);
  useEffect(() => {
    const el = listRef.current;
    if (!el) return undefined;
    const onScroll = () => {
      atBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, [listRef]);
  useEffect(() => {
    const el = listRef.current;
    if (el && atBottomRef.current) el.scrollTop = el.scrollHeight;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return atBottomRef;
}

function Room({ t, lang, token, onStatus }) {
  const [messages, setMessages] = useState([]);
  const [members, setMembers] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hasOlder, setHasOlder] = useState(false);
  const [reported, setReported] = useState(() => new Set());
  const lastIdRef = useRef(0);
  const listRef = useRef(null);
  const atBottomRef = useStickToBottom(listRef, [messages.length]);

  const apply = useCallback(
    (data, { older = false } = {}) => {
      if (!data) return;
      if (!data.ok) {
        if (data.error === 'not_member') onStatus();
        return;
      }
      setMembers(data.members || 0);
      setPaused(!!data.paused);
      const rows = Array.isArray(data.messages) ? data.messages : [];
      if (older) setHasOlder(rows.length >= 100);
      setMessages((prev) => {
        const next = mergeMessages(prev, rows, data.deleted);
        if (next.length) lastIdRef.current = Math.max(lastIdRef.current, next[next.length - 1].id);
        return next;
      });
    },
    [onStatus]
  );

  const poll = useCallback(async () => {
    const { data } = await supabase.rpc('civat_fetch', { p_token: token, p_after: lastIdRef.current, p_before: null });
    apply(data);
  }, [token, apply]);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { data } = await supabase.rpc('civat_fetch', { p_token: token, p_after: 0, p_before: null });
      if (!alive) return;
      apply(data, { older: true });
    })();
    const id = setInterval(() => {
      if (!document.hidden) poll();
    }, POLL_MS);
    const onVis = () => !document.hidden && poll();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      alive = false;
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [token, apply, poll]);

  const loadOlder = async () => {
    const first = messages[0];
    if (!first) return;
    const el = listRef.current;
    const before = el ? el.scrollHeight : 0;
    atBottomRef.current = false;
    const { data } = await supabase.rpc('civat_fetch', { p_token: token, p_after: 0, p_before: first.id });
    apply(data, { older: true });
    requestAnimationFrame(() => {
      if (el) el.scrollTop = el.scrollHeight - before;
    });
  };

  const send = async (body) => {
    const { data, error } = await supabase.rpc('civat_send', { p_token: token, p_body: body });
    if (error || !data) return t.civat_err_generic;
    if (!data.ok) {
      if (data.error === 'not_member') onStatus();
      return civatErrorText(t, data.error);
    }
    atBottomRef.current = true;
    await poll();
    return '';
  };

  const report = async (id) => {
    if (!window.confirm(t.civat_report_confirm)) return;
    const { data } = await supabase.rpc('civat_report', { p_token: token, p_message_id: id });
    if (data && data.ok) setReported((s) => new Set(s).add(id));
  };

  return (
    <section className="bg-cream border border-sand rounded-2xl overflow-hidden flex flex-col h-[min(70vh,640px)] min-h-[420px]">
      <header className="flex items-center justify-between gap-2 px-4 py-2.5 bg-brand-700 text-white">
        <h2 className="font-display font-black text-lg">{t.civat_title}</h2>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-50">
          <Users aria-hidden="true" className="w-4 h-4" />
          {fillText(t.civat_members, { n: members })}
        </span>
      </header>
      {paused && <p className="px-4 py-2 text-sm font-bold bg-sun-100 text-ink border-b border-sun-400">{t.civat_paused}</p>}
      <MessageList
        t={t}
        lang={lang}
        messages={messages}
        listRef={listRef}
        onReport={report}
        reported={reported}
        onLoadOlder={loadOlder}
        hasOlder={hasOlder}
      />
      <Composer t={t} disabled={paused} onSend={send} />
    </section>
  );
}

// Rêveber odeyê li vir dibîne, wek Mamoste dinivîse û peyaman jê dibe.
function AdminRoom({ t, lang, onOpenAdmin }) {
  const [messages, setMessages] = useState([]);
  const [paused, setPaused] = useState(false);
  const [pending, setPending] = useState(0);
  const [error, setError] = useState('');
  const listRef = useRef(null);
  const atBottomRef = useStickToBottom(listRef, [messages.length]);

  const load = useCallback(async () => {
    const [msgs, settings, pend] = await Promise.all([
      supabase
        .from('civat_messages')
        .select('id, sender, body, created_at, civat_members(display_name)')
        .order('id', { ascending: false })
        .limit(150),
      supabase.from('civat_settings').select('paused').eq('id', 1).maybeSingle(),
      supabase.from('civat_members').select('id', { count: 'exact', head: true }).eq('status', 'pending')
    ]);
    if (msgs.error) {
      setError(t.civat_admin_error);
      return;
    }
    setError('');
    setMessages(
      (msgs.data || [])
        .map((m) => ({
          id: m.id,
          sender: m.sender,
          body: m.body,
          created_at: m.created_at,
          name: m.civat_members ? m.civat_members.display_name : '',
          mine: m.sender === 'admin'
        }))
        .reverse()
    );
    if (settings.data) setPaused(!!settings.data.paused);
    setPending(pend.count || 0);
  }, [t.civat_admin_error]);

  useEffect(() => {
    load();
    const id = setInterval(() => !document.hidden && load(), POLL_MS);
    return () => clearInterval(id);
  }, [load]);

  const send = async (body) => {
    const { error: err } = await supabase.from('civat_messages').insert({ sender: 'admin', body: body.slice(0, MAX_LEN) });
    if (err) return t.civat_err_generic;
    atBottomRef.current = true;
    await load();
    return '';
  };

  const remove = async (id) => {
    if (!window.confirm(t.civat_admin_delete_confirm)) return;
    await supabase.from('civat_messages').delete().eq('id', id);
    load();
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={onOpenAdmin} className="h-11 px-4 rounded-xl bg-ink text-white font-bold">
          {t.civat_admin_title}
          {pending > 0 && (
            <span className="ms-2 px-2 py-0.5 rounded-full bg-sun-400 text-ink text-xs font-black">
              {fillText(t.civat_admin_new, { n: pending })}
            </span>
          )}
        </button>
        {paused && <span className="text-sm font-bold text-kilim">{t.civat_admin_paused_note}</span>}
      </div>
      {error && <p className="text-sm font-bold text-kilim">{error}</p>}
      <section className="bg-cream border border-sand rounded-2xl overflow-hidden flex flex-col h-[min(70vh,640px)] min-h-[420px]">
        <header className="px-4 py-2.5 bg-brand-700 text-white font-display font-black text-lg">{t.civat_title}</header>
        <MessageList t={t} lang={lang} messages={messages} listRef={listRef} reported={new Set()} onDelete={remove} />
        <Composer t={{ ...t, civat_placeholder: t.civat_admin_post_ph }} disabled={false} onSend={send} />
      </section>
    </div>
  );
}

export default function CivatPage({ t, lang, isAdmin, onOpenAdmin }) {
  const [token, setToken] = useState(readToken);
  const [me, setMe] = useState(null); // {status, name, intro, retry_at}
  const [showCode, setShowCode] = useState(false);
  const [editing, setEditing] = useState(false);

  const refresh = useCallback(async () => {
    if (!token) {
      setMe({ status: 'none' });
      return;
    }
    const { data, error } = await supabase.rpc('civat_me', { p_token: token });
    if (error || !data || !data.ok) {
      setMe((prev) => prev || { status: 'error' });
      return;
    }
    setMe(data);
  }, [token]);

  useEffect(() => {
    if (isAdmin) return undefined;
    refresh();
    const id = setInterval(() => {
      if (!document.hidden && me && me.status === 'pending') refresh();
    }, STATUS_POLL_MS);
    return () => clearInterval(id);
  }, [isAdmin, refresh, me]);

  const header = <PageHeader title={t.civat_title} sub={t.civat_sub} />;

  if (isAdmin) {
    return (
      <div className="space-y-6">
        {header}
        <AdminRoom t={t} lang={lang} onOpenAdmin={onOpenAdmin} />
      </div>
    );
  }

  const status = me ? me.status : 'loading';
  const retryAt = me && me.retry_at ? new Date(me.retry_at) : null;
  const canRetry = status === 'rejected' && retryAt && retryAt.getTime() <= Date.now();

  return (
    <div className="space-y-6">
      {header}

      {status === 'loading' && (
        <div className="py-12 flex justify-center" role="status" aria-busy="true">
          <span className="h-8 w-8 rounded-full border-4 border-brand-100 border-t-brand-700 animate-spin" />
        </div>
      )}

      {status === 'error' && <p className="text-kilim font-bold">{t.civat_err_generic}</p>}

      {status === 'approved' && (
        <>
          <Room t={t} lang={lang} token={token} onStatus={refresh} />
          <div className="grid gap-4 md:grid-cols-2">
            <Rules t={t} />
            <DeviceAndLeave
              t={t}
              token={token}
              onLeft={() => {
                setToken('');
                setMe({ status: 'none' });
              }}
            />
          </div>
        </>
      )}

      {(status === 'none' || canRetry || (status === 'pending' && editing)) && (
        <div className="grid gap-4 md:grid-cols-2 items-start">
          <div className="space-y-4">
            <JoinForm
              t={t}
              lang={lang}
              token={token}
              initialName={me && me.name ? me.name : ''}
              initialIntro={me && me.intro ? me.intro : ''}
              onHaveCode={status === 'none' ? () => setShowCode((v) => !v) : null}
              onDone={(tok) => {
                setEditing(false);
                setToken(tok);
                setMe((prev) => ({ ...(prev || {}), status: 'pending' }));
              }}
            />
            {showCode && status === 'none' && (
              <CodeForm
                t={t}
                onToken={(c) => {
                  setShowCode(false);
                  setToken(c);
                  setMe(null);
                }}
              />
            )}
          </div>
          <Rules t={t} />
        </div>
      )}

      {status === 'pending' && !editing && (
        <div className="grid gap-4 md:grid-cols-2 items-start">
          <section className="bg-white border border-sand rounded-2xl p-5 space-y-3" role="status">
            <h2 className="font-display font-black text-xl text-ink">{t.civat_pending_title}</h2>
            <p className="text-[15px] text-muted">{t.civat_pending_text}</p>
            {me && me.name && <p className="font-bold text-ink">{me.name}</p>}
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="h-11 px-4 rounded-xl border border-[#D9D0C3] font-bold text-ink"
            >
              {t.civat_edit_request}
            </button>
          </section>
          <div className="space-y-4">
            <Rules t={t} />
            <DeviceAndLeave
              t={t}
              token={token}
              onLeft={() => {
                setToken('');
                setMe({ status: 'none' });
              }}
            />
          </div>
        </div>
      )}

      {status === 'rejected' && !canRetry && (
        <section className="bg-white border border-sand rounded-2xl p-5 space-y-2" role="status">
          <h2 className="font-display font-black text-xl text-ink">{t.civat_rejected_title}</h2>
          {retryAt && (
            <p className="text-[15px] text-muted">
              {fillText(t.civat_rejected_text, { date: formatChatTime(retryAt.toISOString(), lang) })}
            </p>
          )}
        </section>
      )}

      {status === 'blocked' && (
        <section className="bg-white border border-sand rounded-2xl p-5" role="status">
          <p className="text-[15px] font-bold text-ink">{t.civat_blocked_text}</p>
        </section>
      )}
    </div>
  );
}

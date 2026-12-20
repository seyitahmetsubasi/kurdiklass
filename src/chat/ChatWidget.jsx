import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { fillText } from '../home/siteText';

// Baloncuka "Ji me re binivîse": mêvan bê hesab dinivîse, rêveber li /reveber bersiv dide.
// Geroka mêvan kodeke veşartî (64 tîpên hex) di localStorage de digire; tenê bi wê
// kodê axaftina xwe dibîne (fonksiyonên chat_send / chat_fetch di Supabase de).

const TOKEN_KEY = 'kurdiklass_chat_token';
const MAX_LEN = 2000;

function readToken() {
  try {
    const t = localStorage.getItem(TOKEN_KEY) || '';
    return /^[0-9a-f]{64}$/.test(t) ? t : '';
  } catch {
    return '';
  }
}

function makeToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const t = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  try {
    localStorage.setItem(TOKEN_KEY, t);
  } catch {}
  return t;
}

const LOCALES = { KU: 'ku', ZZA: 'tr', CKB: 'ckb', TR: 'tr', EN: 'en', DE: 'de', FR: 'fr', IT: 'it', AR: 'ar', FA: 'fa' };

export function formatChatTime(iso, lang) {
  try {
    const d = new Date(iso);
    const sameDay = new Date().toDateString() === d.toDateString();
    const opts = sameDay
      ? { hour: '2-digit', minute: '2-digit' }
      : { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' };
    return d.toLocaleString(LOCALES[lang] || 'en', opts);
  } catch {
    return '';
  }
}

function errorText(t, code) {
  if (code === 'rate' || code === 'busy') return t.chat_err_rate;
  if (code === 'bad_email') return t.chat_err_email;
  if (code === 'too_long') return t.chat_err_long;
  if (code === 'blocked') return t.chat_err_blocked;
  return t.chat_err_generic;
}

// Ji bo rêveber: hejmara axaftinên bi peyamên nexwendî.
export function useAdminChatUnread(isAdmin, refreshKey = 0) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isAdmin) {
      setCount(0);
      return undefined;
    }
    let alive = true;
    const load = async () => {
      if (document.hidden) return;
      const { count: n, error } = await supabase
        .from('chat_conversations')
        .select('id', { count: 'exact', head: true })
        .gt('admin_unread', 0);
      if (alive && !error) setCount(n || 0);
    };
    load();
    const id = setInterval(load, 45000);
    const onVis = () => !document.hidden && load();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      alive = false;
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [isAdmin, refreshKey]);
  return count;
}

const bottomStyle = { bottom: 'calc(84px + env(safe-area-inset-bottom))' };

export default function ChatWidget({ t, lang, isAdmin, adminUnread = 0, activeView, onOpenAdmin }) {
  const [open, setOpen] = useState(false);
  const [token, setToken] = useState(readToken);
  const [messages, setMessages] = useState([]);
  const [unread, setUnread] = useState(0);
  const [known, setKnown] = useState({ exists: false, name: '', email: '' });
  const [text, setText] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const lastIdRef = useRef(0);
  const listRef = useRef(null);
  const textRef = useRef(null);
  const openRef = useRef(open);
  openRef.current = open;

  const load = useCallback(
    async (markRead) => {
      if (!token) return;
      const { data, error: err } = await supabase.rpc('chat_fetch', {
        p_token: token,
        p_after: lastIdRef.current,
        p_mark_read: !!markRead
      });
      if (err || !data || !data.ok) return;
      setUnread(data.unread || 0);
      setKnown({ exists: !!data.exists, name: data.name || '', email: data.email || '' });
      const rows = Array.isArray(data.messages) ? data.messages : [];
      if (rows.length) {
        lastIdRef.current = rows[rows.length - 1].id;
        setMessages((prev) => {
          const seen = new Set(prev.map((m) => m.id));
          return [...prev, ...rows.filter((m) => !seen.has(m.id))];
        });
      }
    },
    [token]
  );

  // Dema vekirî her 8 çirke, dema girtî her 60 çirke (tenê heke axaftin hebe).
  useEffect(() => {
    if (isAdmin || !token) return undefined;
    load(openRef.current);
    const id = setInterval(() => {
      if (document.hidden) return;
      load(openRef.current);
    }, open ? 8000 : 60000);
    return () => clearInterval(id);
  }, [isAdmin, token, open, load]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const f = setTimeout(() => textRef.current && textRef.current.focus(), 50);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(f);
    };
  }, [open]);

  useEffect(() => {
    if (open && listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [open, messages.length]);

  // Rêveber: tenê agahdariya peyamên nû, ne baloncuk.
  if (isAdmin) {
    if (!adminUnread || activeView === 'admin') return null;
    return (
      <button
        type="button"
        onClick={onOpenAdmin}
        style={bottomStyle}
        data-kk-chat
        className="fixed z-[45] right-4 nav:!bottom-5 inline-flex items-center gap-2 min-h-[48px] px-4 rounded-full bg-sun-400 text-ink font-extrabold shadow-lg hover:bg-sun-300"
      >
        <MessageCircle aria-hidden="true" className="w-5 h-5" />
        {fillText(t.chat_admin_unread_float, { n: adminUnread })}
      </button>
    );
  }

  const send = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body || sending) return;
    if (body.length > MAX_LEN) {
      setError(t.chat_err_long);
      return;
    }
    setSending(true);
    setError('');
    const tok = token || makeToken();
    const { data, error: err } = await supabase.rpc('chat_send', {
      p_token: tok,
      p_body: body,
      p_name: known.exists ? null : name.trim() || null,
      p_email: known.exists ? null : email.trim() || null,
      p_lang: lang,
      p_hp: hp || null
    });
    setSending(false);
    if (err || !data || !data.ok) {
      setError(errorText(t, data && data.error));
      return;
    }
    setText('');
    if (tok !== token) setToken(tok);
    else load(true);
  };

  const showContact = !known.exists && messages.length === 0;
  const lastIsVisitor = messages.length > 0 && messages[messages.length - 1].sender === 'visitor';

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          style={bottomStyle}
          aria-label={unread ? `${t.chat_open} (${unread} ${t.chat_unread})` : t.chat_open}
          data-kk-chat
        className="fixed z-[45] right-4 nav:!bottom-5 inline-flex items-center gap-2 min-h-[52px] px-4 rounded-full bg-kilim text-white font-extrabold shadow-lg hover:bg-[#A30D25] focus:outline-none focus-visible:ring-4 focus-visible:ring-sun-400"
        >
          <MessageCircle aria-hidden="true" className="w-6 h-6" />
          <span className="hidden sm:inline">{t.chat_open}</span>
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-sun-400 text-ink text-xs font-black flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label={t.chat_title}
          style={bottomStyle}
          data-kk-chat
        className="fixed z-[45] left-2 right-2 sm:left-auto sm:right-4 nav:!bottom-5 sm:w-[370px] max-h-[min(560px,calc(100vh-120px))] flex flex-col rounded-2xl bg-cream border border-sand shadow-2xl overflow-hidden"
        >
          <header className="flex items-center justify-between gap-2 px-4 py-3 bg-brand-700 text-white">
            <h2 className="font-display font-black text-lg">{t.chat_title}</h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.chat_close}
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-brand-800"
            >
              <X aria-hidden="true" className="w-5 h-5" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-2" aria-live="polite">
            <p className="text-sm text-muted bg-white border border-sand rounded-xl px-3 py-2">{t.chat_intro}</p>
            {messages.map((m) => {
              const mine = m.sender === 'visitor';
              return (
                <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-[15px] leading-snug whitespace-pre-wrap break-words ${
                      mine ? 'bg-brand-700 text-white' : 'bg-white text-ink border border-sand'
                    }`}
                  >
                    <p className="text-[11px] font-bold opacity-75 mb-0.5">
                      {mine ? t.chat_you : t.chat_team} · {formatChatTime(m.created_at, lang)}
                    </p>
                    {m.body}
                  </div>
                </div>
              );
            })}
            {lastIsVisitor && <p className="text-xs text-muted text-center pt-1">{t.chat_waiting}</p>}
          </div>

          <form onSubmit={send} className="border-t border-sand bg-white p-3 space-y-2">
            {showContact && (
              <div className="grid grid-cols-1 gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  autoComplete="name"
                  placeholder={t.chat_name}
                  aria-label={t.chat_name}
                  className="w-full px-3 py-2 rounded-xl border border-[#D9D0C3] text-sm"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  maxLength={200}
                  autoComplete="email"
                  placeholder={t.chat_email}
                  aria-label={t.chat_email}
                  className="w-full px-3 py-2 rounded-xl border border-[#D9D0C3] text-sm"
                />
              </div>
            )}
            {/* Xefika botan: mirov vê qadê nabîne. */}
            <input
              type="text"
              name="website"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] w-px h-px opacity-0"
            />
            <div className="flex items-end gap-2">
              <textarea
                ref={textRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
                }}
                rows={2}
                maxLength={MAX_LEN}
                placeholder={t.chat_placeholder}
                aria-label={t.chat_placeholder}
                className="flex-1 resize-none px-3 py-2 rounded-xl border border-[#D9D0C3] text-[15px]"
              />
              <button
                type="submit"
                disabled={sending || !text.trim()}
                aria-label={t.chat_send}
                className="h-11 px-3.5 rounded-xl bg-sun-400 text-ink font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <Send aria-hidden="true" className="w-4 h-4 rtl:-scale-x-100" />
                <span className="hidden sm:inline">{sending ? t.chat_sending : t.chat_send}</span>
              </button>
            </div>
            {error && <p className="text-sm font-bold text-kilim">{error}</p>}
            <p className="text-[11px] text-muted">{t.chat_privacy}</p>
          </form>
        </section>
      )}
    </>
  );
}

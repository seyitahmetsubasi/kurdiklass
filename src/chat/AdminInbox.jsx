import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Ban, Mail, MessageCircle, RefreshCw, Send, Trash2 } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { formatChatTime } from './ChatWidget';

// Qutiya peyaman li /reveber: lîsteya axaftinan û bersiv.
// Tenê rêveber (app_metadata.role = 'admin') dikare tabloyan bixwîne (RLS).

const CONV_COLS =
  'id, visitor_name, visitor_email, lang, created_at, last_message_at, last_sender, admin_unread, blocked';

export default function AdminInbox({ t, lang, onUnreadChange }) {
  const [convs, setConvs] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const listRef = useRef(null);
  const selectedRef = useRef(null);
  selectedRef.current = selectedId;

  const loadConvs = useCallback(async () => {
    const { data, error } = await supabase
      .from('chat_conversations')
      .select(CONV_COLS)
      .order('last_message_at', { ascending: false })
      .limit(200);
    if (error) {
      setLoadError(t.chat_admin_error);
      return;
    }
    setLoadError('');
    setConvs(data || []);
  }, [t.chat_admin_error]);

  const loadMessages = useCallback(async (id) => {
    if (!id) return;
    const { data, error } = await supabase
      .from('chat_messages')
      .select('id, sender, body, created_at')
      .eq('conversation_id', id)
      .order('id', { ascending: true })
      .limit(500);
    if (!error && selectedRef.current === id) setMessages(data || []);
  }, []);

  const markRead = useCallback(
    async (id) => {
      const { error } = await supabase.from('chat_conversations').update({ admin_unread: 0 }).eq('id', id).gt('admin_unread', 0);
      if (!error) {
        setConvs((list) => list.map((c) => (c.id === id ? { ...c, admin_unread: 0 } : c)));
        onUnreadChange && onUnreadChange();
      }
    },
    [onUnreadChange]
  );

  useEffect(() => {
    loadConvs();
    const id = setInterval(() => {
      if (document.hidden) return;
      loadConvs();
      if (selectedRef.current) loadMessages(selectedRef.current);
    }, 15000);
    return () => clearInterval(id);
  }, [loadConvs, loadMessages]);

  const selected = convs.find((c) => c.id === selectedId) || null;

  // Dema axaftin vekirî be û peyamên nû bên, wan wek xwendî nîşan bide.
  useEffect(() => {
    if (selected && selected.admin_unread > 0) markRead(selected.id);
  }, [selected, markRead]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages.length, selectedId]);

  const openConv = (id) => {
    setSelectedId(id);
    setMessages([]);
    setReply('');
    setMsg('');
    loadMessages(id);
  };

  const sendReply = async (e) => {
    e.preventDefault();
    const body = reply.trim();
    if (!body || !selected || busy) return;
    setBusy(true);
    setMsg('');
    const { error } = await supabase
      .from('chat_messages')
      .insert({ conversation_id: selected.id, sender: 'admin', body: body.slice(0, 2000) });
    setBusy(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    setReply('');
    await Promise.all([loadMessages(selected.id), loadConvs()]);
  };

  const toggleBlock = async () => {
    if (!selected) return;
    const { error } = await supabase
      .from('chat_conversations')
      .update({ blocked: !selected.blocked })
      .eq('id', selected.id);
    if (error) setMsg(error.message);
    else loadConvs();
  };

  const remove = async () => {
    if (!selected || !window.confirm(t.chat_admin_delete_confirm)) return;
    const { error } = await supabase.from('chat_conversations').delete().eq('id', selected.id);
    if (error) {
      setMsg(error.message);
      return;
    }
    setSelectedId(null);
    setMessages([]);
    await loadConvs();
    onUnreadChange && onUnreadChange();
  };

  const nameOf = (c) => c.visitor_name || `${t.chat_admin_guest} #${c.id.slice(0, 4)}`;
  const unreadTotal = convs.filter((c) => c.admin_unread > 0).length;

  return (
    <div id="peyam" className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 scroll-mt-24">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-black text-slate-900 inline-flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-brand-700" aria-hidden="true" />
          {t.chat_admin_title}
          {unreadTotal > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-sun-400 text-ink text-xs font-black">
              {unreadTotal} {t.chat_admin_new}
            </span>
          )}
        </h2>
        <button
          type="button"
          onClick={() => {
            loadConvs();
            if (selectedId) loadMessages(selectedId);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          {t.chat_admin_refresh}
        </button>
      </div>

      {loadError && <p className="text-xs font-bold text-red-700">{loadError}</p>}

      {!selected ? (
        convs.length === 0 ? (
          <p className="text-xs text-slate-500">{t.chat_admin_empty}</p>
        ) : (
          <ul className="divide-y divide-slate-100 border border-slate-100 rounded-xl max-h-96 overflow-y-auto">
            {convs.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => openConv(c.id)}
                  className="w-full text-start px-3 py-2.5 hover:bg-slate-50 flex items-center justify-between gap-3"
                >
                  <span className="min-w-0">
                    <span className={`block text-sm truncate ${c.admin_unread > 0 ? 'font-black text-slate-900' : 'font-bold text-slate-700'}`}>
                      {nameOf(c)}
                      {c.blocked && <span className="ms-2 text-[11px] text-red-700">({t.chat_admin_blocked})</span>}
                    </span>
                    <span className="block text-xs text-slate-500 truncate">
                      {[c.visitor_email, c.lang, formatChatTime(c.last_message_at, lang)].filter(Boolean).join(' · ')}
                    </span>
                  </span>
                  {c.admin_unread > 0 && (
                    <span className="shrink-0 min-w-[22px] h-[22px] px-1 rounded-full bg-sun-400 text-ink text-xs font-black flex items-center justify-center">
                      {c.admin_unread}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedId(null);
                setMessages([]);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
              {t.chat_admin_back}
            </button>
            <span className="text-sm font-black text-slate-900">{nameOf(selected)}</span>
            {selected.visitor_email && (
              <a
                href={`mailto:${selected.visitor_email}?subject=KurdiKlass`}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 text-xs font-bold hover:underline"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                {t.chat_admin_mail}: {selected.visitor_email}
              </a>
            )}
            <span className="ms-auto flex gap-2">
              <button
                type="button"
                onClick={toggleBlock}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
              >
                <Ban className="w-3.5 h-3.5" aria-hidden="true" />
                {selected.blocked ? t.chat_admin_unblock : t.chat_admin_block}
              </button>
              <button
                type="button"
                onClick={remove}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-xs font-bold text-red-700"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                {t.chat_admin_delete}
              </button>
            </span>
          </div>

          <div ref={listRef} className="max-h-96 overflow-y-auto space-y-2 bg-cream border border-slate-100 rounded-xl p-3">
            {messages.map((m) => {
              const mine = m.sender === 'admin';
              return (
                <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap break-words ${
                      mine ? 'bg-brand-700 text-white' : 'bg-white border border-slate-200 text-slate-900'
                    }`}
                  >
                    <p className="text-[11px] font-bold opacity-75 mb-0.5">
                      {mine ? t.chat_team : nameOf(selected)} · {formatChatTime(m.created_at, lang)}
                    </p>
                    {m.body}
                  </div>
                </div>
              );
            })}
          </div>

          <form onSubmit={sendReply} className="flex items-end gap-2">
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              rows={3}
              maxLength={2000}
              placeholder={t.chat_admin_reply_ph}
              aria-label={t.chat_admin_reply_ph}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <button
              type="submit"
              disabled={busy || !reply.trim()}
              className="h-11 px-4 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              <Send className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              {t.chat_admin_send}
            </button>
          </form>
          {msg && <p className="text-xs font-bold text-red-700">{msg}</p>}
          <p className="text-[11px] text-slate-500">{t.chat_admin_note}</p>
        </div>
      )}
    </div>
  );
}

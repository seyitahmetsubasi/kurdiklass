-- Peyamên malperê: mêvan ji baloncukê dinivîse, rêveber li /reveber bersiv dide.
-- Tenê tabloyên nû û fonksiyonên nû; tiştekî heyî nayê guhertin.
--
-- Ewlehî:
--  * Mêvan bê hesab e. Geroka wî kodeke veşartî (token) çêdike û di localStorage de
--    digire; di databasê de tenê sha256 ya wê heye.
--  * Mêvan tenê bi fonksiyonên chat_send / chat_fetch digihîje axaftina xwe.
--    Ji tabloyan re (anon) tu destûr tune.
--  * Rêveber (app_metadata.role = 'admin') hemû axaftinan dibîne û bersiv dide.
--  * Sînor: 5 peyam / deqîqe û 60 peyam / roj ji bo axaftinekê, 3 axaftinên nû /
--    saet ji bo IP-yekê (tenê HMAC ya IP, 24 saet tê girtin), 100 axaftinên nû û
--    300 peyamên mêvanan / saet ji bo tevahiya malperê.

create table if not exists public.chat_conversations (
  id uuid primary key default gen_random_uuid(),
  token_hash text not null unique,
  visitor_name text check (visitor_name is null or char_length(visitor_name) <= 80),
  visitor_email text check (visitor_email is null or char_length(visitor_email) <= 200),
  lang text check (lang is null or char_length(lang) <= 8),
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now(),
  last_sender text not null default 'visitor' check (last_sender in ('visitor','admin')),
  admin_unread int not null default 0,
  visitor_unread int not null default 0,
  blocked boolean not null default false
);

create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.chat_conversations(id) on delete cascade,
  sender text not null check (sender in ('visitor','admin')),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists chat_messages_conv_idx on public.chat_messages (conversation_id, id);
create index if not exists chat_messages_created_idx on public.chat_messages (created_at) ;
create index if not exists chat_conversations_last_idx on public.chat_conversations (last_message_at desc);

-- Tenê ji bo sînorê axaftinên nû (HMAC ya IP, ne IP bi xwe).
create table if not exists public.chat_rate (
  ip_hash text not null,
  created_at timestamptz not null default now()
);
create index if not exists chat_rate_idx on public.chat_rate (ip_hash, created_at);

-- Mifteya HMAC (yek rêz). Ji API-yê re girtî ye.
create table if not exists public.chat_secret (
  id int primary key default 1 check (id = 1),
  hmac_key text not null default encode(extensions.gen_random_bytes(32), 'hex')
);
insert into public.chat_secret (id) values (1) on conflict do nothing;

alter table public.chat_conversations enable row level security;
alter table public.chat_messages enable row level security;
alter table public.chat_rate enable row level security;
alter table public.chat_secret enable row level security;

revoke all on public.chat_conversations, public.chat_messages, public.chat_rate, public.chat_secret from anon, public;
revoke all on public.chat_rate, public.chat_secret from authenticated;
grant select, update, delete on public.chat_conversations to authenticated;
grant select, insert, delete on public.chat_messages to authenticated;

create policy admin_select_chat_conversations on public.chat_conversations for select to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy admin_update_chat_conversations on public.chat_conversations for update to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin')
  with check (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy admin_delete_chat_conversations on public.chat_conversations for delete to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');

create policy admin_select_chat_messages on public.chat_messages for select to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy admin_insert_chat_messages on public.chat_messages for insert to authenticated
  with check (((select auth.jwt())->'app_metadata'->>'role') = 'admin' and sender = 'admin');
create policy admin_delete_chat_messages on public.chat_messages for delete to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');

-- Piştî her peyamê: dema dawî û hejmarên nexwendî nû dibin.
create or replace function public.chat_after_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.sender = 'visitor' then
    update public.chat_conversations
       set last_message_at = new.created_at, last_sender = 'visitor', admin_unread = admin_unread + 1
     where id = new.conversation_id;
  else
    update public.chat_conversations
       set last_message_at = new.created_at, last_sender = 'admin', visitor_unread = visitor_unread + 1, admin_unread = 0
     where id = new.conversation_id;
  end if;
  return null;
end;
$$;
revoke all on function public.chat_after_message() from public, anon, authenticated;

drop trigger if exists chat_messages_after_insert on public.chat_messages;
create trigger chat_messages_after_insert after insert on public.chat_messages
  for each row execute function public.chat_after_message();

create or replace function public.chat_token_hash(p_token text)
returns text
language sql
immutable
set search_path = ''
as $$ select encode(extensions.digest(p_token, 'sha256'), 'hex') $$;
revoke all on function public.chat_token_hash(text) from public, anon, authenticated;

-- Mêvan peyamek dişîne. Axaftin cara yekem tê çêkirin.
create or replace function public.chat_send(
  p_token text,
  p_body text,
  p_name text default null,
  p_email text default null,
  p_lang text default null,
  p_hp text default null
)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_body text := btrim(coalesce(p_body, ''));
  v_name text := nullif(btrim(coalesce(p_name, '')), '');
  v_email text := nullif(btrim(coalesce(p_email, '')), '');
  v_hash text;
  v_conv public.chat_conversations%rowtype;
  v_ip text;
  v_ip_hash text;
  v_key text;
  v_id bigint;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return json_build_object('ok', false, 'error', 'bad_token');
  end if;
  -- Xefika botan: qadeke veşartî ku mirov nabîne.
  if coalesce(p_hp, '') <> '' then
    return json_build_object('ok', true);
  end if;
  if char_length(v_body) < 1 then
    return json_build_object('ok', false, 'error', 'empty');
  end if;
  if char_length(v_body) > 2000 then
    return json_build_object('ok', false, 'error', 'too_long');
  end if;
  if v_name is not null then v_name := left(v_name, 80); end if;
  if v_email is not null then
    v_email := left(v_email, 200);
    if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
      return json_build_object('ok', false, 'error', 'bad_email');
    end if;
  end if;

  if (select count(*) from public.chat_messages
       where sender = 'visitor' and created_at > now() - interval '1 hour') >= 300 then
    return json_build_object('ok', false, 'error', 'busy');
  end if;

  v_hash := public.chat_token_hash(p_token);
  select * into v_conv from public.chat_conversations where token_hash = v_hash;

  if not found then
    begin
      v_ip := btrim(split_part(coalesce(
        nullif(current_setting('request.headers', true)::json->>'cf-connecting-ip', ''),
        nullif(current_setting('request.headers', true)::json->>'x-real-ip', ''),
        current_setting('request.headers', true)::json->>'x-forwarded-for', ''), ',', 1));
    exception when others then
      v_ip := '';
    end;
    select hmac_key into v_key from public.chat_secret where id = 1;
    v_ip_hash := encode(extensions.hmac(v_ip, v_key, 'sha256'), 'hex');
    delete from public.chat_rate where created_at < now() - interval '24 hours';
    -- Heke IP nayê zanîn, tenê sînorê giştî: 30 axaftinên nû / saet.
    if (v_ip <> '' and (select count(*) from public.chat_rate
          where ip_hash = v_ip_hash and created_at > now() - interval '1 hour') >= 3)
       or (select count(*) from public.chat_rate
          where created_at > now() - interval '1 hour') >= (case when v_ip = '' then 30 else 100 end) then
      return json_build_object('ok', false, 'error', 'rate');
    end if;
    insert into public.chat_rate (ip_hash) values (v_ip_hash);
    insert into public.chat_conversations (token_hash, visitor_name, visitor_email, lang)
      values (v_hash, v_name, v_email, left(nullif(p_lang, ''), 8))
      returning * into v_conv;
  else
    if v_conv.blocked then
      return json_build_object('ok', false, 'error', 'blocked');
    end if;
    if (select count(*) from public.chat_messages
         where conversation_id = v_conv.id and sender = 'visitor'
           and created_at > now() - interval '1 minute') >= 5
       or (select count(*) from public.chat_messages
         where conversation_id = v_conv.id and sender = 'visitor'
           and created_at > now() - interval '24 hours') >= 60 then
      return json_build_object('ok', false, 'error', 'rate');
    end if;
    if v_name is not null or v_email is not null then
      update public.chat_conversations
         set visitor_name = coalesce(v_name, visitor_name),
             visitor_email = coalesce(v_email, visitor_email)
       where id = v_conv.id;
    end if;
  end if;

  insert into public.chat_messages (conversation_id, sender, body)
    values (v_conv.id, 'visitor', v_body)
    returning id into v_id;
  return json_build_object('ok', true, 'id', v_id);
end;
$$;

-- Mêvan axaftina xwe dixwîne (tenê peyamên piştî p_after).
create or replace function public.chat_fetch(p_token text, p_after bigint default 0, p_mark_read boolean default false)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_conv public.chat_conversations%rowtype;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return json_build_object('ok', false, 'error', 'bad_token');
  end if;
  select * into v_conv from public.chat_conversations where token_hash = public.chat_token_hash(p_token);
  if not found then
    return json_build_object('ok', true, 'exists', false, 'messages', '[]'::json, 'unread', 0);
  end if;
  if p_mark_read and v_conv.visitor_unread > 0 then
    update public.chat_conversations set visitor_unread = 0 where id = v_conv.id;
    v_conv.visitor_unread := 0;
  end if;
  return json_build_object(
    'ok', true,
    'exists', true,
    'name', v_conv.visitor_name,
    'email', v_conv.visitor_email,
    'unread', v_conv.visitor_unread,
    'messages', coalesce((
      select json_agg(json_build_object('id', m.id, 'sender', m.sender, 'body', m.body, 'created_at', m.created_at) order by m.id)
        from (select * from public.chat_messages
               where conversation_id = v_conv.id and id > coalesce(p_after, 0)
               order by id limit 200) m
    ), '[]'::json)
  );
end;
$$;

revoke all on function public.chat_send(text, text, text, text, text, text) from public;
revoke all on function public.chat_fetch(text, bigint, boolean) from public;
grant execute on function public.chat_send(text, text, text, text, text, text) to anon, authenticated;
grant execute on function public.chat_fetch(text, bigint, boolean) to anon, authenticated;

-- Civat: odeya axaftinê ya hevpar ji bo xwendekaran (/civat).
-- Tenê tabloyên nû û fonksiyonên nû; tiştekî heyî nayê guhertin.
--
-- Çawa dixebite:
--  * Xwendekar bê hesab e (wek baloncuka peyaman). Geroka wî kodeke veşartî (token)
--    çêdike û di localStorage de digire; di databasê de tenê sha256 ya wê heye.
--  * Xwendekar navekî û danasîneke kurt dinivîse û daxwaza tevlêbûnê dişîne.
--    Rêveber li /reveber qebûl dike an red dike. Tenê endamên qebûlkirî dikarin
--    odeyê bixwînin û binivîsin.
--  * Mêvan û endamên neqebûlkirî ji tabloyan re (anon / authenticated) tu destûr
--    nagirin; tenê bi fonksiyonên civat_* dixebitin.
--  * Rêveber (app_metadata.role = 'admin') hemû tiştî dibîne, dinivîse, jê dibe,
--    asteng dike û odeyê radiwestîne.
--  * Ewlehiya zarokan: girêdan, e-name û hejmarên telefonê ji endaman nayên qebûlkirin.
--  * Sînor: 6 peyam / deqîqe, 300 / roj ji bo endamekî; 1000 peyam / saet ji bo
--    tevahiya odeyê; 3 daxwazên tevlêbûnê / saet ji bo IP-yekê (HMAC ya IP).
--
-- Vegerandin (undo):
--   drop function if exists public.civat_me(text), public.civat_join(text,text,text,text,text,boolean,boolean),
--     public.civat_send(text,text), public.civat_fetch(text,bigint,bigint), public.civat_report(text,bigint),
--     public.civat_leave(text), public.civat_body_problem(text), public.civat_after_delete();
--   drop table if exists public.civat_reports, public.civat_tombstones, public.civat_messages,
--     public.civat_members, public.civat_rate, public.civat_settings;

create table if not exists public.civat_members (
  id uuid primary key default gen_random_uuid(),
  token_hash text not null unique,
  display_name text not null check (char_length(display_name) between 2 and 30),
  intro text check (intro is null or char_length(intro) <= 300),
  lang text check (lang is null or char_length(lang) <= 8),
  status text not null default 'pending' check (status in ('pending','approved','rejected','blocked')),
  created_at timestamptz not null default now(),
  requested_at timestamptz not null default now(),
  decided_at timestamptz,
  last_seen_at timestamptz
);
create unique index if not exists civat_members_name_idx on public.civat_members (lower(display_name));
create index if not exists civat_members_status_idx on public.civat_members (status, requested_at);

create table if not exists public.civat_messages (
  id bigint generated always as identity primary key,
  member_id uuid references public.civat_members(id) on delete cascade,
  sender text not null check (sender in ('member','admin')),
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now(),
  check (sender = 'admin' or member_id is not null)
);
create index if not exists civat_messages_member_idx on public.civat_messages (member_id, created_at);
create index if not exists civat_messages_created_idx on public.civat_messages (created_at);

-- Peyamên jêbirî: da ku amûrên din jî wan ji lîsteyê rakin.
create table if not exists public.civat_tombstones (
  message_id bigint primary key,
  deleted_at timestamptz not null default now()
);

create table if not exists public.civat_reports (
  id bigint generated always as identity primary key,
  message_id bigint not null references public.civat_messages(id) on delete cascade,
  reporter_id uuid not null references public.civat_members(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (message_id, reporter_id)
);

create table if not exists public.civat_rate (
  ip_hash text not null,
  created_at timestamptz not null default now()
);
create index if not exists civat_rate_idx on public.civat_rate (ip_hash, created_at);

create table if not exists public.civat_settings (
  id int primary key default 1 check (id = 1),
  paused boolean not null default false,
  updated_at timestamptz not null default now()
);
insert into public.civat_settings (id) values (1) on conflict do nothing;

alter table public.civat_members enable row level security;
alter table public.civat_messages enable row level security;
alter table public.civat_tombstones enable row level security;
alter table public.civat_reports enable row level security;
alter table public.civat_rate enable row level security;
alter table public.civat_settings enable row level security;

revoke all on public.civat_members, public.civat_messages, public.civat_tombstones,
  public.civat_reports, public.civat_rate, public.civat_settings from anon, public;
revoke all on public.civat_members, public.civat_messages, public.civat_tombstones,
  public.civat_reports, public.civat_rate, public.civat_settings from authenticated;
grant select, update, delete on public.civat_members to authenticated;
grant select, insert, delete on public.civat_messages to authenticated;
grant select, delete on public.civat_reports to authenticated;
grant select, update on public.civat_settings to authenticated;

create policy admin_select_civat_members on public.civat_members for select to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy admin_update_civat_members on public.civat_members for update to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin')
  with check (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy admin_delete_civat_members on public.civat_members for delete to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');

create policy admin_select_civat_messages on public.civat_messages for select to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy admin_insert_civat_messages on public.civat_messages for insert to authenticated
  with check (((select auth.jwt())->'app_metadata'->>'role') = 'admin' and sender = 'admin' and member_id is null);
create policy admin_delete_civat_messages on public.civat_messages for delete to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');

create policy admin_select_civat_reports on public.civat_reports for select to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy admin_delete_civat_reports on public.civat_reports for delete to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');

create policy admin_select_civat_settings on public.civat_settings for select to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy admin_update_civat_settings on public.civat_settings for update to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin')
  with check (((select auth.jwt())->'app_metadata'->>'role') = 'admin');

-- Dema peyamek tê jêbirin (ji hêla rêveber an ji ber ku endam derket), nîşanek dimîne.
create or replace function public.civat_after_delete()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.civat_tombstones (message_id) values (old.id) on conflict do nothing;
  return null;
end;
$$;
revoke all on function public.civat_after_delete() from public, anon, authenticated;

drop trigger if exists civat_messages_after_delete on public.civat_messages;
create trigger civat_messages_after_delete after delete on public.civat_messages
  for each row execute function public.civat_after_delete();

-- Girêdan, e-name an hejmara telefonê di peyamê de? (null = baş e)
create or replace function public.civat_body_problem(p_body text)
returns text
language plpgsql
immutable
set search_path = ''
as $$
declare
  v_m text;
begin
  if p_body ~* '(https?://|www\.|\m[[:alnum:]-]+\.(com|net|org|io|me|tv|gg|ly|co|tr|de|app|link|site|xyz|info|online|ru|uk)\M)' then
    return 'no_links';
  end if;
  if p_body ~ '[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+' then
    return 'personal';
  end if;
  v_m := substring(p_body from '\+?[0-9][0-9 ().-]{5,}[0-9]');
  if v_m is not null and char_length(regexp_replace(v_m, '[^0-9]', '', 'g')) >= 7 then
    return 'personal';
  end if;
  return null;
end;
$$;
revoke all on function public.civat_body_problem(text) from public, anon, authenticated;

-- Rewşa min: ez kî me û daxwaza min li ku ye?
create or replace function public.civat_me(p_token text)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_m public.civat_members%rowtype;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return json_build_object('ok', false, 'error', 'bad_token');
  end if;
  select * into v_m from public.civat_members where token_hash = public.chat_token_hash(p_token);
  if not found then
    return json_build_object('ok', true, 'status', 'none');
  end if;
  if v_m.last_seen_at is null or v_m.last_seen_at < now() - interval '1 minute' then
    update public.civat_members set last_seen_at = now() where id = v_m.id;
  end if;
  return json_build_object(
    'ok', true,
    'status', v_m.status,
    'name', v_m.display_name,
    'intro', v_m.intro,
    'requested_at', v_m.requested_at,
    'retry_at', case when v_m.status = 'rejected' then v_m.decided_at + interval '24 hours' end,
    'paused', (select paused from public.civat_settings where id = 1)
  );
end;
$$;

-- Daxwaza tevlêbûnê (an nûkirina wê).
create or replace function public.civat_join(
  p_token text,
  p_name text,
  p_intro text default null,
  p_lang text default null,
  p_hp text default null,
  p_age_ok boolean default false,
  p_rules_ok boolean default false
)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_name text := regexp_replace(btrim(coalesce(p_name, '')), '\s+', ' ', 'g');
  v_intro text := nullif(btrim(coalesce(p_intro, '')), '');
  v_hash text;
  v_m public.civat_members%rowtype;
  v_ip text;
  v_ip_hash text;
  v_key text;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return json_build_object('ok', false, 'error', 'bad_token');
  end if;
  -- Xefika botan.
  if coalesce(p_hp, '') <> '' then
    return json_build_object('ok', true, 'status', 'pending');
  end if;
  if not coalesce(p_age_ok, false) or not coalesce(p_rules_ok, false) then
    return json_build_object('ok', false, 'error', 'need_ok');
  end if;
  if v_name !~ '^[[:alnum:] ._''-]{2,30}$' or v_name !~ '[[:alpha:]]' then
    return json_build_object('ok', false, 'error', 'bad_name');
  end if;
  if v_intro is not null then
    if char_length(v_intro) > 300 then
      return json_build_object('ok', false, 'error', 'too_long');
    end if;
    if public.civat_body_problem(v_intro) is not null then
      return json_build_object('ok', false, 'error', public.civat_body_problem(v_intro));
    end if;
  end if;

  v_hash := public.chat_token_hash(p_token);
  select * into v_m from public.civat_members where token_hash = v_hash;

  if found then
    if v_m.status = 'blocked' then
      return json_build_object('ok', false, 'error', 'blocked');
    end if;
    if v_m.status = 'approved' then
      return json_build_object('ok', true, 'status', 'approved');
    end if;
    if v_m.status = 'rejected' and v_m.decided_at > now() - interval '24 hours' then
      return json_build_object('ok', false, 'error', 'wait');
    end if;
    if exists (select 1 from public.civat_members where lower(display_name) = lower(v_name) and id <> v_m.id) then
      return json_build_object('ok', false, 'error', 'name_taken');
    end if;
    update public.civat_members
       set display_name = v_name, intro = v_intro, lang = left(nullif(p_lang, ''), 8),
           status = 'pending',
           requested_at = case when status = 'rejected' then now() else requested_at end
     where id = v_m.id;
    return json_build_object('ok', true, 'status', 'pending');
  end if;

  if exists (select 1 from public.civat_members where lower(display_name) = lower(v_name)) then
    return json_build_object('ok', false, 'error', 'name_taken');
  end if;
  if (select count(*) from public.civat_members where status = 'pending') >= 300 then
    return json_build_object('ok', false, 'error', 'busy');
  end if;

  begin
    v_ip := btrim(split_part(coalesce(
      nullif(current_setting('request.headers', true)::json->>'cf-connecting-ip', ''),
      nullif(current_setting('request.headers', true)::json->>'x-real-ip', ''),
      current_setting('request.headers', true)::json->>'x-forwarded-for', ''), ',', 1));
  exception when others then
    v_ip := '';
  end;
  select hmac_key into v_key from public.chat_secret where id = 1;
  v_ip_hash := encode(extensions.hmac(coalesce(v_ip, ''), v_key, 'sha256'), 'hex');
  delete from public.civat_rate where created_at < now() - interval '24 hours';
  if (coalesce(v_ip, '') <> '' and (select count(*) from public.civat_rate
        where ip_hash = v_ip_hash and created_at > now() - interval '1 hour') >= 3)
     or (select count(*) from public.civat_rate
        where created_at > now() - interval '1 hour') >= (case when coalesce(v_ip, '') = '' then 20 else 60 end) then
    return json_build_object('ok', false, 'error', 'rate');
  end if;
  insert into public.civat_rate (ip_hash) values (v_ip_hash);

  insert into public.civat_members (token_hash, display_name, intro, lang)
    values (v_hash, v_name, v_intro, left(nullif(p_lang, ''), 8));
  return json_build_object('ok', true, 'status', 'pending');
exception when unique_violation then
  return json_build_object('ok', false, 'error', 'name_taken');
end;
$$;

-- Endamê qebûlkirî peyamekê dişîne.
create or replace function public.civat_send(p_token text, p_body text)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_body text := btrim(coalesce(p_body, ''));
  v_m public.civat_members%rowtype;
  v_problem text;
  v_id bigint;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return json_build_object('ok', false, 'error', 'bad_token');
  end if;
  select * into v_m from public.civat_members where token_hash = public.chat_token_hash(p_token);
  if not found or v_m.status <> 'approved' then
    return json_build_object('ok', false, 'error', 'not_member', 'status', coalesce(v_m.status, 'none'));
  end if;
  if (select paused from public.civat_settings where id = 1) then
    return json_build_object('ok', false, 'error', 'paused');
  end if;
  if char_length(v_body) < 1 then
    return json_build_object('ok', false, 'error', 'empty');
  end if;
  if char_length(v_body) > 1000 then
    return json_build_object('ok', false, 'error', 'too_long');
  end if;
  v_problem := public.civat_body_problem(v_body);
  if v_problem is not null then
    return json_build_object('ok', false, 'error', v_problem);
  end if;
  if (select count(*) from public.civat_messages
       where member_id = v_m.id and created_at > now() - interval '1 minute') >= 6
     or (select count(*) from public.civat_messages
       where member_id = v_m.id and created_at > now() - interval '24 hours') >= 300
     or (select count(*) from public.civat_messages
       where created_at > now() - interval '1 hour') >= 1000 then
    return json_build_object('ok', false, 'error', 'rate');
  end if;
  if exists (select 1 from public.civat_messages
              where member_id = v_m.id and body = v_body and created_at > now() - interval '2 minutes') then
    return json_build_object('ok', false, 'error', 'dup');
  end if;
  insert into public.civat_messages (member_id, sender, body)
    values (v_m.id, 'member', v_body)
    returning id into v_id;
  update public.civat_members set last_seen_at = now() where id = v_m.id;
  return json_build_object('ok', true, 'id', v_id);
end;
$$;

-- Endamê qebûlkirî odeyê dixwîne: peyamên nû (p_after), an yên kevntir (p_before).
create or replace function public.civat_fetch(p_token text, p_after bigint default 0, p_before bigint default null)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_m public.civat_members%rowtype;
  v_rows json;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return json_build_object('ok', false, 'error', 'bad_token');
  end if;
  select * into v_m from public.civat_members where token_hash = public.chat_token_hash(p_token);
  if not found or v_m.status <> 'approved' then
    return json_build_object('ok', false, 'error', 'not_member', 'status', coalesce(v_m.status, 'none'));
  end if;
  if v_m.last_seen_at is null or v_m.last_seen_at < now() - interval '1 minute' then
    update public.civat_members set last_seen_at = now() where id = v_m.id;
  end if;

  select coalesce(json_agg(json_build_object(
           'id', r.id, 'sender', r.sender, 'name', r.display_name, 'body', r.body,
           'created_at', r.created_at, 'mine', coalesce(r.member_id = v_m.id, false)) order by r.id), '[]'::json)
    into v_rows
    from (
      select msg.id, msg.sender, msg.body, msg.created_at, msg.member_id, mem.display_name
        from public.civat_messages msg
        left join public.civat_members mem on mem.id = msg.member_id
       where (p_before is not null and msg.id < p_before)
          or (p_before is null and msg.id > coalesce(p_after, 0))
       order by case when p_before is not null or coalesce(p_after, 0) = 0 then -msg.id else msg.id end
       limit 100
    ) r;

  return json_build_object(
    'ok', true,
    'status', 'approved',
    'name', v_m.display_name,
    'paused', (select paused from public.civat_settings where id = 1),
    'members', (select count(*) from public.civat_members where status = 'approved'),
    'messages', v_rows,
    'deleted', coalesce((select json_agg(message_id) from public.civat_tombstones
                          where deleted_at > now() - interval '1 day'), '[]'::json)
  );
end;
$$;

-- Endamek peyameke kesekî din ji rêveber re radigihîne.
create or replace function public.civat_report(p_token text, p_message_id bigint)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_m public.civat_members%rowtype;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return json_build_object('ok', false, 'error', 'bad_token');
  end if;
  select * into v_m from public.civat_members where token_hash = public.chat_token_hash(p_token);
  if not found or v_m.status <> 'approved' then
    return json_build_object('ok', false, 'error', 'not_member');
  end if;
  if not exists (select 1 from public.civat_messages
                  where id = p_message_id and (member_id is distinct from v_m.id)) then
    return json_build_object('ok', false, 'error', 'not_found');
  end if;
  if (select count(*) from public.civat_reports
       where reporter_id = v_m.id and created_at > now() - interval '24 hours') >= 20 then
    return json_build_object('ok', false, 'error', 'rate');
  end if;
  insert into public.civat_reports (message_id, reporter_id) values (p_message_id, v_m.id)
    on conflict do nothing;
  return json_build_object('ok', true);
end;
$$;

-- Endam ji odeyê derdikeve: endamtî û hemû peyamên wî têne jêbirin.
create or replace function public.civat_leave(p_token text)
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_m public.civat_members%rowtype;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return json_build_object('ok', false, 'error', 'bad_token');
  end if;
  select * into v_m from public.civat_members where token_hash = public.chat_token_hash(p_token);
  if not found then
    return json_build_object('ok', true);
  end if;
  -- Endamê astengkirî nikare xwe jê bibe û dîsa daxwaz bike.
  if v_m.status = 'blocked' then
    delete from public.civat_messages where member_id = v_m.id;
    return json_build_object('ok', true);
  end if;
  delete from public.civat_members where id = v_m.id;
  return json_build_object('ok', true);
end;
$$;

revoke all on function public.civat_me(text) from public;
revoke all on function public.civat_join(text, text, text, text, text, boolean, boolean) from public;
revoke all on function public.civat_send(text, text) from public;
revoke all on function public.civat_fetch(text, bigint, bigint) from public;
revoke all on function public.civat_report(text, bigint) from public;
revoke all on function public.civat_leave(text) from public;
grant execute on function public.civat_me(text) to anon, authenticated;
grant execute on function public.civat_join(text, text, text, text, text, boolean, boolean) to anon, authenticated;
grant execute on function public.civat_send(text, text) to anon, authenticated;
grant execute on function public.civat_fetch(text, bigint, bigint) to anon, authenticated;
grant execute on function public.civat_report(text, bigint) to anon, authenticated;
grant execute on function public.civat_leave(text) to anon, authenticated;

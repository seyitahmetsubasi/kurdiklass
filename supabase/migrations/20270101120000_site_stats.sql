-- Hejmarên malperê: ziyaretvan, rûpel û dersên Rêya Hînbûnê (bê cookie, bê daneyên kesane).
--
-- Çawa dixebite:
--   * Malper ji bo her rûpelekê û her destpêk / qedandin / derketina dersê public.stat_track()
--     bang dike. Tabloyê rasterast kes nikare binivîse an bixwîne.
--   * IP nayê tomarkirin. Ji IP + user-agent û xwêyeke (salt) rojane / heftane hash tê çêkirin;
--     xwê piştî 8 rojan tê jêbirin, loma hash êdî nayê vegerandin ser kesekî.
--     Bi vî awayî "ziyaretvanên cuda yên rojê / heftê" tên jimartin, bê cookie û bê localStorage.
--   * Rûdan 180 rojan dimînin; berî jêbirinê her roj di public.stat_days de tê berhevkirin.
--   * Tenê rêveber (app_metadata.role = 'admin', bi koda telefonê aal2) public.stat_summary()
--     dixwîne.
--
-- Vegerandin (undo):
--   drop function if exists public.stat_summary(integer, boolean);
--   drop function if exists public.stat_track(text, text, text, text, text, integer, boolean, boolean, text, text, text, boolean);
--   drop function if exists private.stat_rollup(date);
--   drop table if exists public.stat_events, public.stat_days, public.stat_salt;

create schema if not exists private;

create table if not exists public.stat_salt (
  period text primary key check (char_length(period) <= 20),   -- 'd:2027-01-01' an 'w:2026-12-28'
  salt bytea not null default extensions.gen_random_bytes(32),
  created_at timestamptz not null default now()
);

create table if not exists public.stat_events (
  id bigserial primary key,
  at timestamptz not null default now(),
  day date not null,
  kind text not null check (kind in ('view', 'lesson_start', 'lesson_done', 'lesson_exit')),
  visitor_d text not null check (char_length(visitor_d) = 64),  -- hash rojane
  visitor_w text not null check (char_length(visitor_w) = 64),  -- hash heftane
  live boolean not null default true,                           -- false: malpera pêşdîtinê (preview)
  page text check (page is null or char_length(page) <= 40),
  detail text check (detail is null or char_length(detail) <= 120),
  unit_id text check (unit_id is null or char_length(unit_id) <= 60),
  lesson_id text check (lesson_id is null or char_length(lesson_id) <= 80),
  pct smallint check (pct is null or pct between 0 and 100),
  practice boolean,
  failed boolean,
  ref text check (ref is null or char_length(ref) <= 80),
  lang text check (lang is null or char_length(lang) <= 8),
  device text check (device is null or device in ('phone', 'desktop')),
  country text check (country is null or char_length(country) <= 2)
);

create index if not exists stat_events_day_idx on public.stat_events (live, day, kind);
create index if not exists stat_events_lesson_idx on public.stat_events (live, lesson_id) where lesson_id is not null;
create index if not exists stat_events_visitor_idx on public.stat_events (day, visitor_d);

create table if not exists public.stat_days (
  day date not null,
  live boolean not null,
  visitors integer not null default 0,
  views integer not null default 0,
  lesson_starts integer not null default 0,
  lesson_done integer not null default 0,
  google integer not null default 0,
  primary key (day, live)
);

alter table public.stat_salt enable row level security;
alter table public.stat_events enable row level security;
alter table public.stat_days enable row level security;

revoke all on public.stat_salt, public.stat_events, public.stat_days from anon, public, authenticated;
revoke all on sequence public.stat_events_id_seq from anon, public, authenticated;

-- Rêveber dikare bixwîne (wek tabloyên din ên rêveberiyê, bi koda telefonê).
grant select on public.stat_events, public.stat_days to authenticated;
create policy stat_events_admin_read on public.stat_events for select to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy stat_events_admin_read_mfa on public.stat_events as restrictive for select to authenticated
  using ((select private.kk_admin_aal_ok()));
create policy stat_days_admin_read on public.stat_days for select to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy stat_days_admin_read_mfa on public.stat_days as restrictive for select to authenticated
  using ((select private.kk_admin_aal_ok()));

-- Berhevkirina rojekê (ji bo stat_days).
create or replace function private.stat_rollup(p_day date)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.stat_days (day, live, visitors, views, lesson_starts, lesson_done, google)
  select p_day, e.live,
         count(distinct e.visitor_d),
         count(*) filter (where e.kind = 'view'),
         count(*) filter (where e.kind = 'lesson_start'),
         count(*) filter (where e.kind = 'lesson_done'),
         count(distinct e.visitor_d) filter (where e.kind = 'view' and e.ref like 'google.%')
    from public.stat_events e
   where e.day = p_day
   group by e.live
  on conflict (day, live) do update
     set visitors = excluded.visitors, views = excluded.views,
         lesson_starts = excluded.lesson_starts, lesson_done = excluded.lesson_done,
         google = excluded.google;
$$;
revoke all on function private.stat_rollup(date) from public, anon, authenticated;

create or replace function public.stat_track(
  p_kind text,
  p_page text default null,
  p_detail text default null,
  p_unit text default null,
  p_lesson text default null,
  p_pct integer default null,
  p_practice boolean default null,
  p_failed boolean default null,
  p_ref text default null,
  p_lang text default null,
  p_device text default null,
  p_live boolean default true
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := now();
  v_day date := (v_now at time zone 'Europe/Istanbul')::date;
  v_week date := date_trunc('week', v_day)::date;
  v_headers json;
  v_ip text := '';
  v_ua text := '';
  v_country text;
  v_salt_d bytea;
  v_salt_w bytea;
  v_vd text;
  v_vw text;
  v_ref text;
begin
  if p_kind not in ('view', 'lesson_start', 'lesson_done', 'lesson_exit') then
    return;
  end if;

  begin
    v_headers := current_setting('request.headers', true)::json;
    v_ip := btrim(split_part(coalesce(
      nullif(v_headers->>'cf-connecting-ip', ''),
      nullif(v_headers->>'x-real-ip', ''),
      v_headers->>'x-forwarded-for', ''), ',', 1));
    v_ua := left(coalesce(v_headers->>'user-agent', ''), 400);
    v_country := upper(nullif(v_headers->>'cf-ipcountry', ''));
  exception when others then
    v_ip := '';
  end;
  if v_country is not null and v_country !~ '^[A-Z]{2}$' then v_country := null; end if;
  if v_ua ~* '(bot|crawl|spider|slurp|preview|headless|lighthouse)' then
    return;
  end if;

  -- Xwêya rojê û heftê (carekê tê çêkirin); yên ji 8 rojan kevintir tên jêbirin.
  insert into public.stat_salt (period) values ('d:' || v_day), ('w:' || v_week)
    on conflict (period) do nothing;
  select salt into v_salt_d from public.stat_salt where period = 'd:' || v_day;
  select salt into v_salt_w from public.stat_salt where period = 'w:' || v_week;
  v_vd := encode(extensions.hmac(convert_to(v_ip || '|' || v_ua, 'UTF8'), v_salt_d, 'sha256'), 'hex');
  v_vw := encode(extensions.hmac(convert_to(v_ip || '|' || v_ua, 'UTF8'), v_salt_w, 'sha256'), 'hex');

  -- Sînor: 400 rûdan / ziyaretvan / roj, 50 000 / roj bi giştî.
  if (select count(*) from public.stat_events where day = v_day and visitor_d = v_vd) >= 400 then
    return;
  end if;
  if (select count(*) from public.stat_events where day = v_day) >= 50000 then
    return;
  end if;

  -- Roja nû: roja berê berhev bike û tiştên kevin paqij bike (carekê rojê).
  if not exists (select 1 from public.stat_salt where period = 'c:' || v_day) then
    insert into public.stat_salt (period) values ('c:' || v_day) on conflict do nothing;
    perform private.stat_rollup(d::date)
       from generate_series(v_day - 3, v_day - 1, interval '1 day') d;
    delete from public.stat_salt where created_at < v_now - interval '8 days';
    delete from public.stat_events where day < v_day - 180;
  end if;

  v_ref := lower(nullif(btrim(p_ref), ''));
  if v_ref is not null then
    v_ref := regexp_replace(v_ref, '^www\.', '');
    if v_ref !~ '^[a-z0-9.-]{1,80}$' then v_ref := null; end if;
  end if;

  insert into public.stat_events
    (day, kind, visitor_d, visitor_w, live, page, detail, unit_id, lesson_id, pct, practice, failed,
     ref, lang, device, country)
  values
    (v_day, p_kind, v_vd, v_vw, coalesce(p_live, true),
     left(nullif(p_page, ''), 40), left(nullif(p_detail, ''), 120),
     left(nullif(p_unit, ''), 60), left(nullif(p_lesson, ''), 80),
     case when p_pct between 0 and 100 then p_pct end,
     p_practice,
     case when p_kind = 'lesson_exit' then coalesce(p_failed, false) end,
     v_ref, left(upper(nullif(p_lang, '')), 8),
     case when p_device in ('phone', 'desktop') then p_device end,
     v_country);
end;
$$;

revoke all on function public.stat_track(text, text, text, text, text, integer, boolean, boolean, text, text, text, boolean) from public;
grant execute on function public.stat_track(text, text, text, text, text, integer, boolean, boolean, text, text, text, boolean) to anon, authenticated;

-- Kurteya ji bo /reveber (tenê rêveber).
create or replace function public.stat_summary(p_days integer default 30, p_live boolean default true)
returns json
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_today date := (now() at time zone 'Europe/Istanbul')::date;
  v_days integer := greatest(1, least(coalesce(p_days, 30), 180));
  v_from date;
  v_result json;
begin
  if coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') <> 'admin'
     or not (select private.kk_admin_aal_ok()) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  v_from := v_today - (v_days - 1);

  select json_build_object(
    'today', v_today,
    'from', v_from,
    'days', (
      select coalesce(json_agg(json_build_object('day', d::date, 'visitors', coalesce(x.visitors, 0),
                                                 'views', coalesce(x.views, 0))
                               order by d), '[]'::json)
        from generate_series(v_from, v_today, interval '1 day') d
        left join (
          select day, count(distinct visitor_d) visitors, count(*) filter (where kind = 'view') views
            from public.stat_events where live = p_live and day >= v_from group by day
        ) x on x.day = d::date
    ),
    'weeks', (
      select coalesce(json_agg(json_build_object('week', w, 'visitors', n) order by w), '[]'::json)
        from (
          select date_trunc('week', day)::date w, count(distinct visitor_w) n
            from public.stat_events
           where live = p_live and day >= date_trunc('week', v_today)::date - 7 * 7
           group by 1
        ) t
    ),
    'months', (
      select coalesce(json_agg(json_build_object('month', m, 'visitors', v, 'views', pv,
                                                 'lesson_done', ld, 'google', g) order by m), '[]'::json)
        from (
          select to_char(day, 'YYYY-MM') m, sum(visitors) v, sum(views) pv, sum(lesson_done) ld, sum(google) g
            from public.stat_days where live = p_live group by 1
        ) t
    ),
    'totals', (
      select json_build_object(
        'visitors_today', count(distinct visitor_d) filter (where day = v_today),
        'views', count(*) filter (where kind = 'view'),
        'visitor_days', (select count(*) from (select distinct day, visitor_d from public.stat_events
                                                where live = p_live and day >= v_from) s),
        'lesson_starts', count(*) filter (where kind = 'lesson_start' and practice is not true),
        'lesson_done', count(*) filter (where kind = 'lesson_done' and practice is not true),
        'google', count(distinct (day, visitor_d)) filter (where kind = 'view' and ref like 'google.%')
      )
        from public.stat_events where live = p_live and day >= v_from
    ),
    'pages', (
      select coalesce(json_agg(json_build_object('page', page, 'views', n) order by n desc), '[]'::json)
        from (select page, count(*) n from public.stat_events
               where live = p_live and day >= v_from and kind = 'view' and page is not null
               group by page order by n desc limit 12) t
    ),
    'words', (
      select coalesce(json_agg(json_build_object('word', detail, 'views', n) order by n desc), '[]'::json)
        from (select detail, count(*) n from public.stat_events
               where live = p_live and day >= v_from and kind = 'view' and page = 'ferheng-word'
                 and detail is not null
               group by detail order by n desc limit 10) t
    ),
    'refs', (
      select coalesce(json_agg(json_build_object('ref', ref, 'visitors', n) order by n desc), '[]'::json)
        from (select ref, count(distinct (day, visitor_d)) n from public.stat_events
               where live = p_live and day >= v_from and kind = 'view' and ref is not null
               group by ref order by n desc limit 10) t
    ),
    'langs', (
      select coalesce(json_agg(json_build_object('lang', lang, 'visitors', n) order by n desc), '[]'::json)
        from (select lang, count(distinct (day, visitor_d)) n from public.stat_events
               where live = p_live and day >= v_from and lang is not null
               group by lang order by n desc) t
    ),
    'devices', (
      select coalesce(json_agg(json_build_object('device', device, 'visitors', n) order by n desc), '[]'::json)
        from (select device, count(distinct (day, visitor_d)) n from public.stat_events
               where live = p_live and day >= v_from and device is not null
               group by device order by n desc) t
    ),
    'countries', (
      select coalesce(json_agg(json_build_object('country', country, 'visitors', n) order by n desc), '[]'::json)
        from (select country, count(distinct (day, visitor_d)) n from public.stat_events
               where live = p_live and day >= v_from and country is not null
               group by country order by n desc limit 10) t
    ),
    'lessons', (
      select coalesce(json_agg(json_build_object(
               'unit', unit_id, 'lesson', lesson_id,
               'starts', starts, 'done', done, 'exits', exits, 'fails', fails,
               'exit_pct', exit_pct, 'replays', replays) order by unit_id, lesson_id), '[]'::json)
        from (
          select unit_id, lesson_id,
                 count(*) filter (where kind = 'lesson_start' and practice is not true) starts,
                 count(*) filter (where kind = 'lesson_done' and practice is not true) done,
                 count(*) filter (where kind = 'lesson_exit' and practice is not true and failed is not true) exits,
                 count(*) filter (where kind = 'lesson_exit' and practice is not true and failed) fails,
                 round(avg(pct) filter (where kind = 'lesson_exit' and practice is not true and failed is not true))::int exit_pct,
                 count(*) filter (where kind = 'lesson_start' and practice) replays
            from public.stat_events
           where live = p_live and day >= v_from and lesson_id is not null
           group by unit_id, lesson_id
        ) t
    )
  ) into v_result;
  return v_result;
end;
$$;

revoke all on function public.stat_summary(integer, boolean) from public, anon;
grant execute on function public.stat_summary(integer, boolean) to authenticated;

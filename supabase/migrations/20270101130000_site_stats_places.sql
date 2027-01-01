-- Hejmarên malperê: welat, herêm (il) û bajarê nêzîk (ji sernivîsên Vercel, bi /api/geo).
-- Tenê hejmarên giştî yên rojane tên tomarkirin (public.stat_places): ne IP, ne tiştek ji bo kesekî.
-- Bajar nêzîk e (ji IP tê texmînkirin), ne her dem rast e.
--
-- Vegerandin (undo): fonksiyona stat_track ya kevn (12 parametre) ji 20270101120000_site_stats.sql
-- dîsa biafirîne, paşê:
--   drop function if exists public.stat_track(text, text, text, text, text, integer, boolean, boolean, text, text, text, boolean, text, text, text);
--   drop function if exists public.stat_places_summary(integer, boolean);
--   drop table if exists public.stat_places;

create table if not exists public.stat_places (
  day date not null,
  live boolean not null,
  country text not null check (country ~ '^[A-Z]{2}$'),
  region text not null default '' check (char_length(region) <= 10),
  city text not null default '' check (char_length(city) <= 80),
  visitors integer not null default 0,
  views integer not null default 0,
  primary key (day, live, country, region, city)
);
alter table public.stat_places enable row level security;
revoke all on public.stat_places from anon, public, authenticated;
grant select on public.stat_places to authenticated;
create policy stat_places_admin_read on public.stat_places for select to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy stat_places_admin_read_mfa on public.stat_places as restrictive for select to authenticated
  using ((select private.kk_admin_aal_ok()));

drop function if exists public.stat_track(text, text, text, text, text, integer, boolean, boolean, text, text, text, boolean);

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
  p_live boolean default true,
  p_country text default null,
  p_region text default null,
  p_city text default null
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
  v_first boolean;
  v_pc text;
  v_pr text;
  v_pcity text;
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

  -- Cih: tenê hejmara giştî (welat / herêm / bajar), ne bi ziyaretvan ve girêdayî.
  if p_kind = 'view' then
    v_first := not exists (select 1 from public.stat_events
                            where day = v_day and visitor_d = v_vd and kind = 'view');
    v_pc := upper(coalesce(nullif(btrim(p_country), ''), v_country, ''));
    if v_pc !~ '^[A-Z]{2}$' then v_pc := ''; end if;
    v_pr := left(coalesce(regexp_replace(btrim(coalesce(p_region, '')), '[^A-Za-z0-9-]', '', 'g'), ''), 10);
    v_pcity := left(btrim(regexp_replace(coalesce(p_city, ''), '[[:cntrl:]<>"]', '', 'g')), 80);
    if v_pc <> '' then
      insert into public.stat_places as s (day, live, country, region, city, visitors, views)
        values (v_day, coalesce(p_live, true), v_pc, v_pr, v_pcity, case when v_first then 1 else 0 end, 1)
        on conflict (day, live, country, region, city) do update
          set visitors = s.visitors + excluded.visitors, views = s.views + 1;
    end if;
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

revoke all on function public.stat_track(text, text, text, text, text, integer, boolean, boolean, text, text, text, boolean, text, text, text) from public;
grant execute on function public.stat_track(text, text, text, text, text, integer, boolean, boolean, text, text, text, boolean, text, text, text) to anon, authenticated;


create or replace function public.stat_places_summary(p_days integer default 30, p_live boolean default true)
returns json
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_today date := (now() at time zone 'Europe/Istanbul')::date;
  v_from date := v_today - (greatest(1, least(coalesce(p_days, 30), 400)) - 1);
begin
  if coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') <> 'admin'
     or not (select private.kk_admin_aal_ok()) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return json_build_object(
    'countries', (
      select coalesce(json_agg(json_build_object('country', country, 'visitors', v, 'views', pv) order by v desc, pv desc), '[]'::json)
        from (select country, sum(visitors) v, sum(views) pv from public.stat_places
               where live = p_live and day >= v_from group by country order by v desc, pv desc limit 20) t
    ),
    'regions', (
      select coalesce(json_agg(json_build_object('country', country, 'region', region, 'visitors', v, 'views', pv) order by v desc, pv desc), '[]'::json)
        from (select country, region, sum(visitors) v, sum(views) pv from public.stat_places
               where live = p_live and day >= v_from and region <> '' group by country, region
               order by v desc, pv desc limit 20) t
    ),
    'cities', (
      select coalesce(json_agg(json_build_object('country', country, 'region', region, 'city', city, 'visitors', v, 'views', pv) order by v desc, pv desc), '[]'::json)
        from (select country, region, city, sum(visitors) v, sum(views) pv from public.stat_places
               where live = p_live and day >= v_from and city <> '' group by country, region, city
               order by v desc, pv desc limit 25) t
    )
  );
end;
$$;
revoke all on function public.stat_places_summary(integer, boolean) from public, anon;
grant execute on function public.stat_places_summary(integer, boolean) to authenticated;

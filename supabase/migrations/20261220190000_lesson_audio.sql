-- Dengên dersan: tomarên rêveber (dengê wî/wê) ji bo peyv û hevokên Rêya Hînbûnê.
-- Her rêz: key (nivîsa Kurmancî ya normalkirî, bkz. src/learnPath/audio.js audioKey)
-- → url (pelê dengê li Cloudflare R2, peldanka ses/).
-- Herkes dikare bixwîne; tenê rêveber (app_metadata.role = 'admin') dinivîse.
--
-- Vegerandin (undo):
--   drop table if exists public.lesson_audio;

create table if not exists public.lesson_audio (
  key text primary key check (char_length(key) between 1 and 400),
  text text not null check (char_length(text) between 1 and 400),
  url text not null check (url ~ '^https://' and char_length(url) <= 1000),
  mime text check (mime is null or char_length(mime) <= 80),
  duration_ms integer check (duration_ms is null or (duration_ms >= 0 and duration_ms <= 60000)),
  size_bytes integer check (size_bytes is null or (size_bytes >= 0 and size_bytes <= 5000000)),
  unit_id text check (unit_id is null or char_length(unit_id) <= 60),
  updated_at timestamptz not null default now()
);

alter table public.lesson_audio enable row level security;

revoke all on public.lesson_audio from anon, public, authenticated;
grant select on public.lesson_audio to anon, authenticated;
grant insert, update, delete on public.lesson_audio to authenticated;

create policy lesson_audio_read on public.lesson_audio for select to anon, authenticated
  using (true);
create policy lesson_audio_admin_insert on public.lesson_audio for insert to authenticated
  with check (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy lesson_audio_admin_update on public.lesson_audio for update to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin')
  with check (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
create policy lesson_audio_admin_delete on public.lesson_audio for delete to authenticated
  using (((select auth.jwt())->'app_metadata'->>'role') = 'admin');

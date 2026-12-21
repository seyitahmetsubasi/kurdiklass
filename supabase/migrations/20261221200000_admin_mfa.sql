-- Piştrastkirina du-gavî ya rêveberiyê (TOTP), li ser serverê jî.
--
-- Qanûn: heke rêveber (app_metadata.role = 'admin') amûreke TOTP ya piştrastkirî heye,
-- her nivîsandin û xwendina tenê-rêveber divê bi danişîneke aal2 be (şîfre + koda telefonê).
-- Heke hîn amûr tune, tiştek naguhere (wek berê). Loma ev dikare berî sazkirinê jî were danîn
-- bê ku rêveber derî li xwe bigire.
--
-- Rê: ji bo her polîtîkaya rêveberiyê ya heyî (PERMISSIVE), polîtîkayeke RESTRICTIVE ya
-- bi heman fermanê (SELECT/INSERT/UPDATE/DELETE/ALL) bi navê <nav>_mfa tê zêdekirin.
-- Polîtîkayên heyî nayên guhertin.
--
-- Vegerandin (undo):
--   do $$ declare r record; begin
--     for r in select schemaname, tablename, policyname from pg_policies
--              where permissive = 'RESTRICTIVE' and policyname like '%\_mfa' loop
--       execute format('drop policy %I on %I.%I', r.policyname, r.schemaname, r.tablename);
--     end loop; end $$;
--   drop function if exists private.kk_admin_aal_ok();

create schema if not exists private;
grant usage on schema private to authenticated;

create or replace function private.kk_admin_aal_ok()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') <> 'admin'
      or coalesce((select auth.jwt()) ->> 'aal', '') = 'aal2'
      or not exists (
        select 1
        from auth.mfa_factors f
        where f.user_id = (select auth.uid())
          and f.status = 'verified'
      );
$$;

revoke all on function private.kk_admin_aal_ok() from public;
revoke all on function private.kk_admin_aal_ok() from anon;
grant execute on function private.kk_admin_aal_ok() to authenticated;

do $$
declare
  r record;
  expr text;
  pname text;
begin
  for r in
    select schemaname, tablename, policyname, cmd
    from pg_policies
    where permissive = 'PERMISSIVE'
      and schemaname in ('public', 'storage')
      and (coalesce(qual, '') like '%app_metadata%' or coalesce(with_check, '') like '%app_metadata%')
      and (coalesce(qual, '') like '%''admin''%' or coalesce(with_check, '') like '%''admin''%')
  loop
    pname := left(r.policyname, 59) || '_mfa';
    if r.schemaname = 'storage' then
      expr := '(bucket_id not in (''materials'', ''materyal'')) or (select private.kk_admin_aal_ok())';
    else
      expr := '(select private.kk_admin_aal_ok())';
    end if;
    execute format('drop policy if exists %I on %I.%I', pname, r.schemaname, r.tablename);
    if r.cmd in ('SELECT', 'DELETE') then
      execute format('create policy %I on %I.%I as restrictive for %s to authenticated using (%s)',
                     pname, r.schemaname, r.tablename, r.cmd, expr);
    elsif r.cmd = 'INSERT' then
      execute format('create policy %I on %I.%I as restrictive for insert to authenticated with check (%s)',
                     pname, r.schemaname, r.tablename, expr);
    else
      execute format('create policy %I on %I.%I as restrictive for %s to authenticated using (%s) with check (%s)',
                     pname, r.schemaname, r.tablename, r.cmd, expr, expr);
    end if;
  end loop;
end $$;

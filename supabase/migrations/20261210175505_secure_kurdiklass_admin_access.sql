-- KurdiKlass security hardening.
CREATE TABLE IF NOT EXISTS public.site_translations (
  lang text NOT NULL,
  field_key text NOT NULL,
  field_value text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT site_translations_pkey PRIMARY KEY (lang, field_key)
);
ALTER TABLE public.site_translations ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE t text; p record;
BEGIN
 FOREACH t IN ARRAY ARRAY['categories','materials','kurmanci_exercises','dictionary','ferheng','lessons','site_settings','site_translations'] LOOP
  FOR p IN SELECT policyname FROM pg_policies WHERE schemaname='public' AND tablename=t LOOP
   EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',p.policyname,t);
  END LOOP;
  EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO anon, authenticated USING (true)','public_read_'||t,t);
  EXECUTE format('CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK (((select auth.jwt())->''app_metadata''->>''role'') = ''admin'')','admin_insert_'||t,t);
  EXECUTE format('CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING (((select auth.jwt())->''app_metadata''->>''role'') = ''admin'') WITH CHECK (((select auth.jwt())->''app_metadata''->>''role'') = ''admin'')','admin_update_'||t,t);
  EXECUTE format('CREATE POLICY %I ON public.%I FOR DELETE TO authenticated USING (((select auth.jwt())->''app_metadata''->>''role'') = ''admin'')','admin_delete_'||t,t);
 END LOOP;
END $$;

DROP POLICY IF EXISTS "Give anon users access to JPG images in folder b9j0vg_0" ON storage.objects;
DROP POLICY IF EXISTS "Give anon users access to JPG images in folder b9j0vg_1" ON storage.objects;
DROP POLICY IF EXISTS "Public delete materials bucket" ON storage.objects;
DROP POLICY IF EXISTS "Public read materials bucket" ON storage.objects;
DROP POLICY IF EXISTS "Public update materials bucket" ON storage.objects;
DROP POLICY IF EXISTS "Public upload materials bucket" ON storage.objects;
CREATE POLICY "Public can read materials bucket" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id='materials');
CREATE POLICY "Admins can upload materials" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id='materials' AND ((select auth.jwt())->'app_metadata'->>'role')='admin');
CREATE POLICY "Admins can update materials" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id='materials' AND ((select auth.jwt())->'app_metadata'->>'role')='admin') WITH CHECK (bucket_id='materials' AND ((select auth.jwt())->'app_metadata'->>'role')='admin');
CREATE POLICY "Admins can delete materials" ON storage.objects FOR DELETE TO authenticated USING (bucket_id='materials' AND ((select auth.jwt())->'app_metadata'->>'role')='admin');

DO $$
BEGIN
 IF (SELECT count(*) FROM auth.users)=1 THEN
  UPDATE auth.users SET raw_app_meta_data=COALESCE(raw_app_meta_data,'{}'::jsonb)||'{"role":"admin"}'::jsonb
  WHERE id=(SELECT id FROM auth.users LIMIT 1);
 END IF;
END $$;
REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;

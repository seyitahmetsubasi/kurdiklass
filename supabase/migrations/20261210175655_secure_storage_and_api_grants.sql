-- Explicit Data API privileges; RLS remains the row-level gate.
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Remove legacy public write access from the old 'materyal' bucket.
DROP POLICY IF EXISTS "Herkes görebilir 4y2d6f_0" ON storage.objects;
DROP POLICY IF EXISTS "Materyal tam erisim" ON storage.objects;
DROP POLICY IF EXISTS "Sadece admin yükleyebilir 4y2d6f_0" ON storage.objects;
DROP POLICY IF EXISTS "Sadece admin yükleyebilir 4y2d6f_1" ON storage.objects;
DROP POLICY IF EXISTS "Sadece admin yükleyebilir 4y2d6f_2" ON storage.objects;
DROP POLICY IF EXISTS "Sadece admin yükleyebilir 4y2d6f_3" ON storage.objects;
CREATE POLICY "Public can read legacy materyal bucket" ON storage.objects
 FOR SELECT TO anon, authenticated USING (bucket_id='materyal');
CREATE POLICY "Admins can write legacy materyal bucket" ON storage.objects
 FOR ALL TO authenticated
 USING (bucket_id='materyal' AND ((select auth.jwt())->'app_metadata'->>'role')='admin')
 WITH CHECK (bucket_id='materyal' AND ((select auth.jwt())->'app_metadata'->>'role')='admin');

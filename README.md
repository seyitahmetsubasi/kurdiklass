# KurdîKlass

React + Vite application for Kurmanji Kurdish learning materials.

## Local development

1. Copy `.env.example` to `.env`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (a Supabase publishable/anon key only; never use a service-role or secret key in the browser).
3. Install dependencies with `npm ci`.
4. Run `npm run dev`.

## Database and admin access

Supabase schema changes are stored in `supabase/migrations/`. Admin authorization uses the server-managed `app_metadata.role = 'admin'` claim. Do not use editable `user_metadata` for authorization.

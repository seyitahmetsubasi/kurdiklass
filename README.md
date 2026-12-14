# KurdîKlass

React + Vite application for Kurmanji Kurdish learning materials.

## Local development

1. Copy `.env.example` to `.env`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (a Supabase publishable/anon key only; never use a service-role or secret key in the browser).
3. Install dependencies with `npm ci`.
4. Run `npm run dev`.

## Database and admin access

Supabase schema changes are stored in `supabase/migrations/`. Admin authorization uses the server-managed `app_metadata.role = 'admin'` claim. Do not use editable `user_metadata` for authorization.

## Dosya barkirin: Cloudflare R2

Dosyayên ku rêveber bar dike (naverok, wêneyê bergê, PDF-ya rêberê, wêneyên tetbîqatan) diçin Cloudflare R2 dema ev guherbar di Vercel de hene:

| Guherbar | Mînak |
| --- | --- |
| `R2_ACCOUNT_ID` | nasnameya hesabê Cloudflare |
| `R2_ACCESS_KEY_ID` | ji API token-a R2 |
| `R2_SECRET_ACCESS_KEY` | ji API token-a R2 (veşartî) |
| `R2_BUCKET` | `kurdiklass-materyal` |
| `R2_PUBLIC_URL` | `https://pub-....r2.dev` |

- `api/r2-upload.js`: rêveberiyê kontrol dike û URL-yek îmzekirî (1 saet) dide; gerok dosyayê rasterast dişîne R2. Herî zêde 5 GB.
- Bê van guherbaran malper wek berê Supabase Storage bi kar tîne (herî zêde 50 MB).
- Kovaya R2 divê CORS polîtîkayek hebe ku `PUT` ji malperê qebûl dike.
- `api/r2-migrate.js` + bişkoja "Depoya dosyayan" di /reveber de: dosyayên Supabase yên ku malper hîn bi kar tîne kopî dike `legacy/<kova>/<rê>` û girêdanan diguherîne. Tiştek ji Supabase nayê jêbirin.

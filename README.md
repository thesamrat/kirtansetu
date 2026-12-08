# KirtanSetu · कीर्तनसेतु

Find temples for joyous kirtan or silent meditation, with etiquette, special events, Dharmaguru visits and an
open seva ledger. Vite + React 18 + TypeScript + Tailwind + Supabase + Leaflet. Hindi and English.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in your own Supabase project URL + anon key
npm run dev                  # http://localhost:8080
```

Without a reachable database the app shows its 21 curated temples read-only.

## Supabase (your own project)

1. Create a new Supabase project and put its URL and anon/publishable key in `.env.local`.
2. Apply the migrations in `supabase/migrations/` in order (SQL editor or `supabase db push`):
   `20261201000000_base_roles.sql` (roles + `has_role`), then `20261202120000_kirtansetu.sql`
   (tables, RLS, triggers, RPCs, temple seed).
3. In Authentication → URL configuration, add your site URL and `/auth` redirect URLs.
4. Make yourself admin (admins can delete temples/events/visits and restore hidden items):
   `INSERT INTO public.user_roles (user_id, role) SELECT id, 'admin' FROM auth.users WHERE email = 'you@example.com';`

Access model: anyone can read; signed-in users can register temples, add events and RSVP/report; only admins delete.
The seva ledger is writable only by the service role; the in-app "seva" is a local demo until a payment
webhook exists. Never put the `service_role` key in the frontend or in this repo.

## Checks

```bash
npm run typecheck && npm run lint && npm run build
```

End-to-end checks (Playwright is not a dependency; use a global install). They answer all Supabase traffic from an
in-memory mock, so nothing touches a real project:

```bash
VITE_SUPABASE_URL=https://testproj.supabase.co VITE_SUPABASE_PUBLISHABLE_KEY=test npm run dev &
NODE_PATH=$(npm root -g) node e2e/kirtansetu.e2e.cjs
NODE_PATH=$(npm root -g) node e2e/lang-auth.e2e.cjs
```

## Notes

- Language is one switch in the header (`src/lib/lang.ts`, saved in `localStorage`).
- Theme tokens (dark saffron/gold/violet) live in `src/index.css`; change them there to rebrand.
- Map tiles come from Esri's public World Street Map; check its terms/attribution before a public launch.
- Origin: extracted from the Dharmsangrah project (`/kirtansetu`).

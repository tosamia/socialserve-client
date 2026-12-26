# SocialServe Client

Frontend for **SocialServe — Social Development Events Platform** (B14-A08).

**Website:** SocialServe — Community Events for Real Impact  
**Live URL:** https://socialserve-client.vercel.app

## Key Features
1. **Discover upcoming community events** with search, event-type filtering, and pagination, excluding past events.
2. **Create events** with Zod form validation, future-date enforcement, and creator identity saved from the authenticated session.
3. **Join events** with duplicate-join protection and automatic "already joined" state detection.
4. **Manage your own events** — update or delete only events you created, with strict server-side ownership enforcement.
5. **Track joined events** sorted by event date, plus a profile view to update your name and photo URL.
6. **Authentication** via BetterAuth (email/password + Google social login) with JWT issuance for protected Express API calls.
7. **Global light/dark theme toggle**, loading skeletons, toast notifications, and a responsive desktop/tablet/mobile layout.

## Tech
- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- BetterAuth client (email/password + Google) proxied to the Express API, which hosts BetterAuth + MongoDB adapter
- JWT used for protected Express API calls

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file and fill values:
   ```bash
   cp .env.example .env.local
   ```
3. Run in development:
   ```bash
   npm run dev
   ```

## Environment
See `.env.example`. Never commit real secrets. Only `NEXT_PUBLIC_*` values are exposed to the browser.

| Variable | Purpose |
|---|---|
| `AUTH_UPSTREAM_URL` | Express API URL that hosts BetterAuth (e.g. `https://socialserve-server.onrender.com`); `/api/auth/*` is proxied there |
| `BETTER_AUTH_URL` | Public URL of this Next.js app; also JWT issuer/audience configured on the Express service |
| `NEXT_PUBLIC_APP_URL` | Browser-visible app URL for the auth client |
| `NEXT_PUBLIC_API_URL` | Browser-visible Express API base URL |

BetterAuth secrets (`BETTER_AUTH_SECRET`, `MONGODB_URI`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`) live only on the Express server so database access stays restricted to its allowlisted egress.

## Deployment (Vercel)
Import this repository into Vercel (Next.js is auto-detected) and set the four environment variables above, using the deployed URLs. Set `AUTH_UPSTREAM_URL=https://socialserve-server.onrender.com`. On the Express server set `BETTER_AUTH_URL` and `CLIENT_URL` to the Vercel URL and add the same `BETTER_AUTH_SECRET`; JWT issuer, audience, and JWKS then match automatically.

For Google OAuth, add `https://<your-vercel-domain>/api/auth/callback/google` as an authorized redirect URI in Google Cloud Console.

## Image credits
- Homepage hero overlapping photo (`public/images/community-tree-planting.jpg`): *"20231104 volunteers plant trees"* by BLMUtah, marked Public Domain Mark 1.0 (https://creativecommons.org/publicdomain/mark/1.0/).

## Notes
- Private routes use real server-side BetterAuth session checks through the same-origin `/api/auth/get-session` endpoint (and `proxy.ts` for Next.js 16 route protection).
- This repo is the frontend; the Express API (which hosts BetterAuth and connects to MongoDB Atlas) lives in the separate `socialserve-server` repository.
- The same-origin auth proxy keeps cookies (`SameSite=Lax`), the Google OAuth callback URL, and JWT issuer/audience identical to a direct Next.js deployment without requiring Vercel to connect to MongoDB Atlas.
- Legal pages: Privacy Policy (`/privacy`) and Terms of Service (`/terms`), linked from the site footer.

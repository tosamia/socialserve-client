# SocialServe Client

Frontend for **SocialServe — Social Development Events Platform** (B14-A08).

**Website:** SocialServe — Community Events for Real Impact  
**Live URL:** Pending deployment (will be updated after Vercel deployment)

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
- BetterAuth (email/password + Google) with MongoDB adapter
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
| `MONGODB_URI` | MongoDB connection used by the BetterAuth MongoDB adapter |
| `BETTER_AUTH_SECRET` | Secret used to sign/encrypt auth data (min 32 random chars) |
| `BETTER_AUTH_URL` | Public URL of this Next.js app; also JWT issuer/audience |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth credentials (enables social login) |
| `NEXT_PUBLIC_APP_URL` | Browser-visible app URL for the auth client |
| `NEXT_PUBLIC_API_URL` | Browser-visible Express API base URL |

## Deployment (Vercel)
Import this repository into Vercel (Next.js is auto-detected) and set the environment variables listed above, using the deployed URLs for `BETTER_AUTH_URL`, `NEXT_PUBLIC_APP_URL`, and `NEXT_PUBLIC_API_URL`. Add the deployed origin to the Express server's `CLIENT_URL` and set `BETTER_AUTH_URL` on the server to the same Vercel URL so JWT issuer, audience, and JWKS match.

For Google OAuth, add `https://<your-vercel-domain>/api/auth/callback/google` as an authorized redirect URI in Google Cloud Console.

## Image credits
- Homepage hero overlapping photo (`public/images/community-tree-planting.jpg`): *"20231104 volunteers plant trees"* by BLMUtah, marked Public Domain Mark 1.0 (https://creativecommons.org/publicdomain/mark/1.0/).

## Notes
- Private routes use real server-side BetterAuth session checks (and `proxy.ts` for Next.js 16 route protection).
- This repo is the frontend; the Express API lives in the separate `socialserve-server` repository.
- For MongoDB Atlas / replica sets, multi-document transactions remain enabled in the BetterAuth adapter. For a standalone local MongoDB instance, transactions are automatically disabled because standalone servers do not support them.

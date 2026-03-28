# ATRIAC Web App

ATRIAC is a Next.js (App Router) application with:

- NextAuth (Google login)
- Prisma + PostgreSQL (Supabase)
- tRPC API routes
- Public pages + admin dashboard

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Fill `.env.local` values.

4. Generate Prisma client and sync database:

```bash
npx prisma generate
npx prisma db push
```

5. Run development server:

```bash
npm run dev
```

## Vercel Deployment

1. Push this repo to GitHub.
2. Import the repo into Vercel.
3. In Vercel Project Settings -> Environment Variables, add all variables from `.env.example`.
4. Set production `NEXTAUTH_URL` to your deployed domain, for example:

```text
https://atriac.vercel.app
```

5. Redeploy.

### Exact Production Checklist

1. In Vercel -> Settings -> Environment Variables, add these for `Production`:

```text
DATABASE_URL=
DIRECT_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=https://your-domain.vercel.app
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
```

2. In Google Cloud Console -> OAuth 2.0 Client:

- Authorized JavaScript origin:
	- `https://your-domain.vercel.app`
- Authorized redirect URI:
	- `https://your-domain.vercel.app/api/auth/callback/google`

3. (Optional for local dev) Keep localhost entries in the same Google OAuth client:

- `http://localhost:3000`
- `http://localhost:3000/api/auth/callback/google`

4. Trigger a fresh production deploy from Vercel after env updates.

5. First deploy verification:

- Open `/api/auth/session` and confirm it responds.
- Login using Google.
- Confirm `/admin` is accessible only for `ADMIN` role.
- Create one announcement/event in admin and verify it appears on `/`.

## Required Environment Variables

Use `.env.example` as the source of truth:

- `DATABASE_URL`
- `DIRECT_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `UPLOADTHING_SECRET`
- `UPLOADTHING_APP_ID`

## Build Commands

- Local/CI build:

```bash
npm run build
```

Note: `postinstall` runs `prisma generate`, which helps ensure Prisma client is available on Vercel installs.

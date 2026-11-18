# JaytiX website

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4. Built for Vercel.

## Run locally
    npm install
    cp .env.example .env.local
    npm run dev

## Deploy
1. Push to GitHub.
2. In Vercel: Add New Project, import the repo (framework auto-detected, no settings needed).
3. Add the environment variables from `.env.example`. The contact form needs `RESEND_API_KEY` (resend.com) and a verified sending domain for `CONTACT_FROM`.
4. Add the domain jaytix.com in Project Settings, Domains.

## Where things live
- Colours: top of `app/globals.css` (`@theme`). Change them there only.
- Copy, services, offices: `lib/data.ts`
- Hero animation: `components/Constellation.tsx` (canvas, respects reduced motion)
- Logo: loaded from jaytix.com. For production, save it to `public/logo.png` and change `SITE.logo` in `lib/data.ts`.

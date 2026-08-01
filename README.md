# Retention OS

A B2B SaaS marketing site + product dashboard for **Retention OS** — an AI platform that predicts
customer churn, explains why it's happening, quantifies revenue at risk, and automatically triggers
retention actions (email, WhatsApp, discounts, support escalation).

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** for styling, hand-built component primitives in the shadcn/ui style
- **Supabase** for auth + Postgres (optional — the app runs in demo mode without it)
- **Stripe** for billing (optional — pricing checkout falls back to a demo flow without it)
- In-memory mock data layer (`lib/data.ts`) standing in for the production database, so every
  screen is fully interactive out of the box with no setup required

## Running locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The app works immediately with **no environment variables set** —
sign-up/sign-in issue a demo session cookie, and the dashboard reads from the seeded mock data in
`lib/data.ts`. This lets you click through the entire product (trigger a retention action, filter
customers, browse billing) without any backend provisioning.

## Wiring up real services

### Auth + database (Supabase)
1. Create a project at supabase.com and copy its URL and anon key into `.env.local`.
2. Create tables for `customers`, `retention_actions`, and `playbooks` mirroring the shapes in
   `types/index.ts`.
3. Replace the calls in `lib/data.ts` with Supabase queries, and swap the `/api/auth/session`
   route for `@supabase/ssr`'s server auth helpers (the client factory is already scaffolded in
   `lib/supabase.ts`).

### Billing (Stripe)
1. Create Products/Prices for the Growth and Scale plans in the Stripe dashboard.
2. Set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_GROWTH`, and `STRIPE_PRICE_SCALE` in `.env.local`.
3. Add a webhook endpoint (`/api/stripe/webhook`, not included — a good next addition) to sync
   subscription status back into your database.
4. With these set, the pricing page's checkout buttons create real Stripe Checkout sessions
   instead of the demo redirect in `app/api/stripe/checkout/route.ts`.

### Automation channels (email / WhatsApp / discounts)
`app/api/actions/route.ts` is where a triggered playbook action is created. In production, this is
where you'd call your email provider (e.g. Resend/SendGrid), the WhatsApp Business API, or your
discount/coupon service, then persist the resulting `RetentionAction` to Postgres instead of the
in-memory array.

## Project structure

```
app/
  page.tsx                    Marketing landing page
  pricing/                    Pricing page
  (auth)/sign-in|sign-up|forgot-password/
  dashboard/
    layout.tsx                Sidebar + topbar shell, reads session cookie
    page.tsx                  Overview: stats, top-risk accounts, recent actions
    customers/page.tsx        Searchable/filterable customer list
    customers/[id]/page.tsx   Risk reasons, ARR at risk, trend, playbooks, history
    automations/page.tsx      Full action history + save-rate stats
    settings/page.tsx
    billing/page.tsx
    loading.tsx / error.tsx
  api/
    customers/route.ts        GET (filterable)
    actions/route.ts          GET / POST (trigger an action)
    actions/[id]/route.ts     PATCH (update status/outcome)
    stripe/checkout/route.ts  POST (Stripe Checkout, demo fallback)
    auth/session/route.ts     POST/DELETE (demo session cookie)
components/
  ui/                         Button, Card, Badge, Input, Skeleton
  marketing/                  Navbar, Footer, Logo, Hero risk feed, Auth shell
  dashboard/                  Sidebar, Topbar, RiskMeter, Sparkline, Playbook card, Stat card
lib/                          data.ts (mock db), stripe.ts, supabase.ts, utils.ts
types/                        Shared domain types
middleware.ts                 Protects /dashboard/* behind the session cookie
```

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import it at vercel.com/new.
3. Add the environment variables from `.env.example` you want live (all are optional for a demo
   deploy).
4. Deploy. Vercel auto-detects Next.js — no build config needed.

For a non-Vercel host, `npm run build && npm run start` serves the production build on port 3000.

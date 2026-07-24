# Prime Estate — Premium Full-Stack Real Estate Platform

A production-grade, original luxury real-estate website + CMS built with **Next.js 15 (App Router)**,
**React 19**, **TypeScript (strict)**, **Tailwind CSS**, **Framer Motion**, **Supabase**
(PostgreSQL · Auth · Storage · Realtime), **TanStack Query**, **React Hook Form** and **Zod**.

Inspired by premium real-estate aesthetics — original code, no third-party template cloned.
Developed by **[Prashant Kumar](https://prxsnt.vercel.app)**.

---

## ✨ Features

**Marketing site** — animated hero with parallax collage · animated gradients & glassmorphism ·
animated counters · featured properties · services · testimonials · pricing · FAQ accordion ·
contact form · scroll-progress bar · ⌘K command palette · dark/light mode · SEO metadata ·
sitemap · robots · JSON-LD structured data.

**Auth (Supabase only, no Lovable Auth)** — Email login/signup · Google OAuth · forgot & reset
password · email verification · session persistence · protected routes via middleware.

**Admin CMS** (locked to `meinkxun@gmail.com` as Super Admin) — Dashboard · Analytics · Recent
Activity · Properties (full CRUD) · Blogs · Pages · Categories · Testimonials · FAQs · Media
Library (Supabase Storage upload) · Forms/Inquiries · Notifications · Users (RBAC) · Appearance
editor (live) · SEO · Audit Logs · Settings (export/backup).

**Backend** — PostgreSQL schema · Row Level Security on every table · `is_admin()` /
`is_super_admin()` security-definer helpers · storage buckets with policies · realtime publication ·
rate-limited public API routes · service-role isolated to server only.

---

## 🚀 Quick start

```bash
# 1. Install
npm install

# 2. Configure env
cp .env.example .env.local     # then fill in your Supabase keys

# 3. Set up the database
#    In the Supabase dashboard → SQL editor, run in order:
#      supabase/migrations/0001_init.sql
#      supabase/seed.sql

# 4. Run
npm run dev                    # http://localhost:3000
```

### Environment variables (`.env.local`)

| Variable | Where | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | client+server | Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client+server | Anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Never exposed to the browser |
| `NEXT_PUBLIC_SITE_URL` | both | e.g. `https://yourdomain.com` |
| `NEXT_PUBLIC_SUPER_ADMIN_EMAIL` | both | Defaults to `meinkxun@gmail.com` |

---

## 🔐 Becoming Super Admin

The SQL trigger `handle_new_user()` auto-assigns the `super_admin` role to `meinkxun@gmail.com`
the moment that email signs up. Just sign up with that email and visit `/admin`.
All other users default to `user`; promote them from **Admin → Users**.

---

## 🔑 Enabling Google login

1. Supabase Dashboard → **Authentication → Providers → Google** → enable.
2. Create OAuth credentials in Google Cloud Console.
3. Add redirect URL: `https://<project-ref>.supabase.co/auth/v1/callback`.
4. Paste the Client ID/Secret into Supabase. The in-app button already targets `/auth/callback`.

---

## ☁️ Deploy to Vercel

1. Push this repo to GitHub.
2. Import into Vercel.
3. Add the env vars above (mark `SUPABASE_SERVICE_ROLE_KEY` as sensitive/server-only).
4. Set your Supabase **Auth → URL Configuration → Site URL** to the Vercel domain and add
   `https://your-domain/auth/callback` to redirect URLs.
5. Deploy.

---

## 🗂 Project structure

```
prime-estate/
├─ supabase/
│  ├─ migrations/0001_init.sql   # schema + RLS + storage + realtime
│  └─ seed.sql                   # real starter content
├─ src/
│  ├─ app/
│  │  ├─ (marketing)/            # public site (home, properties)
│  │  ├─ (auth)/                 # login, signup, forgot/reset
│  │  ├─ admin/                  # CMS (RBAC-gated) + server actions
│  │  ├─ dashboard/              # authenticated user area
│  │  ├─ api/                    # contact, newsletter, admin export
│  │  ├─ auth/                   # OAuth callback, email confirm, signout
│  │  ├─ sitemap.ts · robots.ts · layout.tsx · not-found.tsx
│  ├─ components/  (ui · site · sections · admin · motion · auth · dashboard)
│  ├─ hooks/       (use-auth)
│  ├─ lib/         (supabase clients · auth guards · queries · validations · utils)
│  ├─ providers/   (theme · react-query)
│  ├─ types/       (database types)
│  └─ middleware.ts  # session refresh + route protection
└─ config: next.config.mjs · tailwind.config.ts · tsconfig.json (strict)
```

---

## 🛡 Security notes

- **RLS is enabled on every table.** Public content is readable; writes require `is_admin()`.
- **Service-role key** is only ever imported by `src/lib/supabase/admin.ts`, which throws if run
  in the browser. It is used solely inside server route handlers.
- Security headers set in `next.config.mjs`; secure cookies handled by `@supabase/ssr`.
- Public API routes (`/api/contact`, `/api/newsletter`) are rate-limited and Zod-validated.
- For production rate limiting across serverless instances, swap `src/lib/rate-limit.ts` for
  Upstash Redis.

---

## 📈 Performance

Server Components by default · streaming with `loading.tsx` skeletons · `next/image` with
AVIF/WebP · `optimizePackageImports` for icons/motion · ISR (`revalidate = 60`) on public pages ·
route-level code splitting · prefetched `<Link>`s.

---

## 📝 License

Provided to the project owner. Attribution: **Developed by Prashant Kumar — https://prxsnt.vercel.app**

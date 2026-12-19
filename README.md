# Tanzania Apps Solutions (TAS) Website

Multi-page bilingual (English & Swahili) company website for **Tanzania Apps Solutions (TAS)** in Arusha, Tanzania. Built with Vite, React, TypeScript, Tailwind CSS v4, React Router v6 (`BrowserRouter`), Framer Motion, `lucide-react`, Supabase, and Resend.

## Local Development

```bash
npm install
npm run dev
```

Build and type-check:

```bash
npm run build
```

## Environment Variables

Copy `.env.example` to `.env.local` (never commit real secrets):

```env
VITE_SITE_URL=https://tanzaniaappssolutions.vercel.app
VITE_ANALYTICS_ENABLED=false

# Server-side only (used inside /api/lead.ts on Vercel)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
RESEND_API_KEY=re_xxxxxxxxx
RESEND_FROM=TAS Website <onboarding@resend.dev>
LEAD_TO_EMAIL=tanzaniaappssolutions@gmail.com
```

## Supabase Setup

1. Create a new project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** and run the contents of `/supabase/schema.sql`.
   - This creates the `public.leads` table with Row Level Security (RLS) enabled and **no public policies** so only the server-side `/api/lead.ts` route (using `SUPABASE_SERVICE_ROLE_KEY`) can write records.
3. Copy **Project URL** into `SUPABASE_URL` and the **service_role** key into `SUPABASE_SERVICE_ROLE_KEY` in Vercel Environment Variables.

## Resend Email Setup

1. Sign up at [Resend](https://resend.com) using `tanzaniaappssolutions@gmail.com`.
2. Create an API key and set it as `RESEND_API_KEY`.
3. Before verifying your custom domain, keep `RESEND_FROM` as:
   `TAS Website <onboarding@resend.dev>`
   (Resend's sandbox sender delivers only to the email that owns your Resend account.)
4. Once your custom domain is verified in Resend, update `RESEND_FROM` to e.g. `TAS Website <hello@yourdomain.co.tz>`.

## Deploying on Vercel

1. Push this repository to GitHub and import it in [Vercel](https://vercel.com).
2. Add the environment variables above in **Project Settings → Environment Variables**.
3. `vercel.json` is already configured with an SPA rewrite so direct refreshes on `/services`, `/portfolio/ujenzi-link`, `/about`, and `/contact` never 404, while leaving `/api/*` routed to serverless functions.
4. Click **Deploy**.

## Switching to Your Custom Domain

1. Add your custom domain in **Vercel → Project Settings → Domains** and update your DNS records as shown by Vercel.
2. Update `VITE_SITE_URL` in Vercel Environment Variables (no trailing slash), e.g. `https://yourdomain.co.tz`.
3. Update the URL inside `public/robots.txt` and `public/sitemap.xml` to match your custom domain.
4. Redeploy so canonical URLs, Open Graph tags, and JSON-LD `Organization` schema reflect the new domain.

## Adding Brand Logos & Real Portfolio Screenshots

- **Logo files**: Vector SVG logo assets live in `/public/brand/` (`logo-mark.svg`, `logo-mark-white.svg`, `logo-horizontal.svg`, `logo-horizontal-white.svg`, `logo-full.svg`, `logo-full-white.svg`, `og-image.svg`, `og-image.png`). Icons live in `/public/favicon.svg`, `/public/favicon.ico`, `/public/favicon-32.png`, and `/public/apple-touch-icon.png`. If you prefer rasterized exports from your original `Logo_white.png`, replace those files with the same filenames.
- **Project screenshots**: Drop real production screenshots into `/public/projects/` and update `screenshotUrl` in `/src/data/projects.ts` (for example `/projects/ujenzi-link.webp`).

## Adding a New Project

Open `/src/data/projects.ts` and append an entry to the `PROJECTS` array with:
- `slug` (URL-safe unique ID)
- `name`
- `category` (`'website' | 'web-system' | 'e-commerce' | 'mobile-app'`)
- `typeLabel`, `shortDescription`, `overview`, `challenge`, and `features` in both `en` and `sw`
- `techStack`
- `screenshotUrl`
- `liveUrl` (optional — omit or leave empty string if not public yet)
- `featured` (`true` to show on the home page; up to 3 shown)

Also add the new `/portfolio/<slug>` entry to `/public/sitemap.xml`.

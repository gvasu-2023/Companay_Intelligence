# KU Placement Intelligence Hub — Phase 1

UI-only build of the **Karunya Institute of Technology and Sciences (Deemed University)** Companies Research & Placement Analytics Portal.

## Phase 1 scope

- **No backend.** All data comes from a hardcoded seed in `src/data/seedCompanies.ts`.
- **No login.** Every route is public.
- **No college logo asset.** The hero uses text only (`KU · INTELLIGENCE PLATFORM` pill + wordmark).
- **No CTC / Stipend / Selection Ratio** anywhere.

## Routes

- `/` — Company grid (search + 5 category filters).
- `/company` → redirects to `/company/intelligence`.
- `/company/intelligence` — 22-section intelligence dossier.
- `/company/skills` — 12 skill cards with 10-level roadmaps.

Selection is persisted in `localStorage` under `selected-company`, so deep links and refreshes work.

## Stack note

This template ships with **TanStack Start + Tailwind v4**, so the original "React Router 6 + Tailwind v3" requirement was satisfied with the stack-equivalent primitives (TanStack Router file-based routes, Tailwind v4 with the same HSL design tokens). The data layer (`src/lib/companyData.ts`) is pure normalizers that accept raw `short_json`/`full_json` shapes, so swapping seed → Supabase in Phase 2 is a one-file change.

## Env

Optional: `VITE_LOGO_DEV_PUBLISHABLE_KEY` to use logo.dev for recruiter logos. Without it, falls back to seed `logo_url`, then to an initial-letter circle.

## Phase 2 — Supabase

1. Paste your **Supabase project** values into `./.env`:
   - `VITE_SUPABASE_URL=`
   - `VITE_SUPABASE_ANON_KEY=`
2. Then run:
   - `npm install`
   - `npm run dev`

Only `.env` values are a manual step; no auth/login is added. The portal remains public + read-only.


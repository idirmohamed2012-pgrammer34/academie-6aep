# GitHub Copilot Instructions — OLYMPIAADE (`idirmohamed2012-pgrammer34/academie-6aep`)

## Mission & Scope
This monorepo (`apps/eleve`, `apps/suivi`, `packages/shared`) powers **OLYMPIAADE** (6AEP Moroccan Mathematics Olympiads preparation + parent/teacher tracking).
During UI/UX modernization passes, **operate strictly in DESIGN-ONLY mode** unless a task explicitly authorizes backend or schema work in a separate PR.

## Hard Prohibitions (Never Violate)
1. **Supabase, Auth & RLS:** Never modify `packages/shared/src/supabase.ts`, auth flows, session handlers, SQL migrations, tables, RPCs, triggers, or Row-Level Security (RLS) policies.
2. **Existing Features & Contracts:** Never remove or alter the 20 chapters, courses, exercises/corrections, 4 mock exams (`/60`), daily/timed challenges, mistake notebook, science lab, XP/stars/badges, student progress, parent/teacher dashboard, or student-parent linking. Do not rename or delete exported types in `packages/shared/src/types.ts` or `packages/shared/src/level.ts`.
3. **Deployment Config & Dependencies:** Do not modify `apps/*/vercel.json` or add/remove/bump dependencies without explicit approval.

## Allowed Edit Zones
- Stylesheets, design tokens, CSS variables, Tailwind theme layers, radii, shadows, and micro-interactions.
- Presentational surfaces and RTL/i18n helpers (`FR`, `AR` with `dir="rtl"` and Arabic font stack, `EN`; equations and `/60` scores isolated with `dir="ltr"` and `tabular-nums`).

## Verification
- Confirm zero changes to RLS, auth, or Supabase queries.
- Run workspace TypeScript and build checks before opening or merging any PR.

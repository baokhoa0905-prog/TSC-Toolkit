# TSC Startup Toolkit — Product Proposal & Feasibility Workspace

A startup-grade product development, financial modeling, and BOD feasibility workspace built for **The Student Council (TSC) · Event Department — Product Development**.

## Architecture Highlights
- **Framework**: Next.js 15 (App Router) + TypeScript (Strict) + Tailwind CSS
- **State Management**: Zustand with `localStorage` persistence (ready for Supabase PostgreSQL sync in Phase 3)
- **Validation**: Zod schema validation enforcing `REQ / REC / OPT` priority markers and the **Golden Rule on Unknown Numbers** (`TBD` flag instead of `0 VND`)
- **Pure Calculation Engine (`src/lib/calculations/`)**: Every formula is isolated into pure, unit-tested TypeScript functions shared across Financial Lab, What-If Simulator, Proposal Builder, and BOD Review.

## Quick Start (Local Development)
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

## Run Unit Tests (Vitest)
```bash
npm test
```

## Deploy to Vercel via GitHub
1. Push this repository to GitHub (`git init && git add . && git commit -m "Initial TSC Startup Toolkit" && git push`).
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
3. Vercel auto-detects Next.js via `vercel.json` — click **Deploy**.

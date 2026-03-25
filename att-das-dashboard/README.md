# AT&T DAS Project Dashboard — Ahearn Holtzman Inc.

Live project tracking dashboard for the AT&T Distributed Antenna System (DAS) installation in the NRT (North River Tunnel) Amtrak tunnel.

## Tech Stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Database:** Supabase (Postgres + RLS + Auth + Storage)
- **Styling:** Tailwind CSS
- **Charts:** Apache ECharts (echarts-for-react)
- **Tables:** TanStack Table v8
- **Auth:** Supabase Auth
- **Deployment:** Vercel

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.local.example .env.local
   ```
   Fill in your Supabase project URL, anon key, and service role key.

3. **Set up database:**
   Run the migration in `supabase/migrations/001_initial_schema.sql` against your Supabase project, then run `supabase/seed.sql`.

4. **Seed weekly production data:**
   ```bash
   npm run seed
   ```

5. **Start development server:**
   ```bash
   npm run dev
   ```

## Project Structure

```
app/
  (auth)/login/       — Authentication pages
  (dashboard)/        — Main dashboard (sidebar layout)
    page.tsx          — Overview dashboard
    south-tube/       — NRT South Tube detail
    north-tube/       — NRT North Tube detail
    weekly/           — Weekly production table + chart
    locations/        — All locations overview
    photos/           — Progress photo gallery
    admin/upload/     — Excel upload
    admin/users/      — User management
  api/                — API routes
components/
  layout/             — Sidebar, TopBar, MobileNav
  dashboard/          — KPICard, StatusPill, Charts
  tables/             — TanStack Table components
  ui/                 — AnimatedNumber, ProgressBar, etc.
lib/
  supabase/           — Supabase client configs
  data/               — Seed data constants
  excel/              — Excel parsing (Phase 2)
supabase/
  migrations/         — SQL schema
  seed.sql            — Initial seed data
```

## Data Sources

All current data is sourced from project emails and Excel reports provided by Samruddhi Salunkhe (Ahearn Holtzman) to David Brewer (AT&T) between September–December 2025.

---

*Ahearn Holtzman Inc. — Partnerships Built on Trust*

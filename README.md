# AT&T DAS Installation Dashboard

**Developer:** Prasanna Salunkhe

## The Problem

Ahearn Holtzman Inc. manages large-scale AT&T Distributed Antenna System (DAS) installations across two active tunnel projects — the North River Tunnel (NRT) and the East River Tunnel (ERT). These projects generate thousands of data points every week: production hours, lost time, installation item counts, completion percentages, shift schedules, and progress photos across dozens of locations and install categories.

Before this dashboard, all of that data lived in scattered Excel spreadsheets and email threads. Project managers had no single place to see real-time progress, compare tunnels, or spot trends. Generating a weekly status update meant manually pulling numbers from multiple files, and stakeholders had to wait for someone to compile a report before they could see where things stood.

## The Solution

I built a full-stack web dashboard that transforms raw project data into clear, interactive visuals — giving the team instant visibility into every aspect of the installation.

**What it does:**

- **Project Overview** — Side-by-side comparison of NRT and ERT with completion rings, production hours, and key metrics at a glance
- **Drill-Down Analytics** — Break down each tunnel by tube, location, and install category with production vs. lost time charts, weekly trends, and shift utilisation grids
- **Installation Tracker** — Searchable, sortable tables showing every install item with quantity, completion status, and balance remaining
- **Excel Upload Pipeline** — Project managers upload their weekly Excel reports directly; the system parses and ingests the data automatically
- **Progress Photos** — Visual timeline of on-site work tied to specific locations
- **Role-Based Access** — Supabase authentication with row-level security so stakeholders only see what they need
- **Data Freshness Alerts** — Automatic warnings when data hasn't been updated recently, so the team knows exactly how current their view is

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Database | Supabase (PostgreSQL + Row Level Security) |
| Auth | Supabase Auth |
| Charts | Apache ECharts |
| Tables | TanStack Table v8 |
| Deployment | Vercel |

## Impact

- Replaced a manual, spreadsheet-driven reporting workflow with a live dashboard
- Gave stakeholders real-time project visibility without waiting for compiled reports
- Enabled tracking of 27+ install categories across multiple tunnel locations in one view
- Reduced the time to generate a status update from hours of spreadsheet work to a single page load

## Getting Started

See [`att-das-dashboard/README.md`](att-das-dashboard/README.md) for setup instructions.

---
Live- https://ahearnholtzamanprojects.vercel.app/

*Built by Prasanna Salunkhe for Ahearn Holtzman Inc.*

# JobOpportunitiesDashboard Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-04-15

## Active Technologies

- JavaScript (ES2022+) — Node.js 22 LTS (backend), React 19 (frontend) (001-job-opportunities-dashboard)

## Project Structure

```text
backend/
frontend/
tests/
```

## Commands

npm test; npm run lint

## Code Style

JavaScript (ES2022+) — Node.js 22 LTS (backend), React 19 (frontend): Follow standard conventions

## Recent Changes

- 001-job-opportunities-dashboard: Added JavaScript (ES2022+) — Node.js 22 LTS (backend), React 19 (frontend)

<!-- MANUAL ADDITIONS START -->
## Full Technology Stack

**Frontend**: React 19, Vite 5, React Router 6, Tailwind CSS 3 (`darkMode: 'class'`), Headless UI 2, Heroicons 2, Recharts 2, date-fns 3
**Backend**: Node.js 22 LTS, Express 5, cors, dotenv
**Testing**: Vitest + React Testing Library (frontend); Vitest + Supertest (backend)
**Storage**: In-memory mock (`backend/src/data/mock-jobs.js`) — PostgreSQL in Phase 2

## Architecture Rules (Non-Negotiable)

- The application is **strictly read-only**. No INSERT, UPDATE, DELETE, or DDL anywhere. Backend exposes only `GET /api/jobs`, `GET /api/jobs/:id`, `GET /api/metrics`.
- No modals, dialogs, drawers, or overlays for content. Job detail is a dedicated page route `/jobs/:id`.
- No authentication, sessions, login, or user accounts — ever.
- All database/mock identifiers use `snake_case` (`job_id`, `job_title`, `salary_min`, etc.).

## Mandatory Formatting Utilities

Two utilities MUST be used at the presentation layer — never bypass them:

1. `formatSalary(min, max)` → `€{n}k–€{m}k` (e.g., `€60k–€85k`). Returns `"Not specified"` when both are null. Uses `Math.floor` for rounding.
2. `formatRelativeDate(timestamp)` → `"2 days ago"` — uses `date-fns` v3 `formatDistanceToNow`.

Frontend versions live in `frontend/src/utils/`. Backend versions live in `backend/src/formatters/`.

## Key Component Inventory

- `AppShell` — Root layout with Header + Sidebar + `<Outlet />`
- `TopHeader` — Sticky header, app name "AI Training Dashboard", logo, dark mode toggle
- `Sidebar` — Collapsed by default (icon-only); expand/collapse with CSS transition; active page highlighted
- `MetricCard` / `MetricsRow` — 4 summary metrics at top of landing page
- `JobCard` / `JobGrid` — Responsive grid (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`)
- `StatusBadge` — Color-coded pill; colors defined in `constants/statusColors.js`
- `BenefitIcon` / `BenefitsList` — Heroicons 2 icons; mapped in `constants/benefitIcons.js`
- `DashboardPage` — Landing page (metrics + grid)
- `JobDetailPage` — Full detail view at `/jobs/:id`

## Status Badge Colors (Tailwind classes)

| Status | Background | Text |
|--------|-----------|------|
| Open | `bg-green-100 dark:bg-green-900/30` | `text-green-700 dark:text-green-400` |
| Filled | `bg-blue-100 dark:bg-blue-900/30` | `text-blue-700 dark:text-blue-400` |
| Closed | `bg-gray-100 dark:bg-gray-700` | `text-gray-600 dark:text-gray-300` |
| On Hold | `bg-amber-100 dark:bg-amber-900/30` | `text-amber-700 dark:text-amber-400` |
| Unknown | `bg-gray-100 dark:bg-gray-700` | `text-gray-500 dark:text-gray-400` |

## Benefit Icon Mapping (Heroicons 2)

`health_insurance` → `HeartIcon` | `education` → `AcademicCapIcon` | `flexible_hours` → `ClockIcon`
`remote_work` → `HomeIcon` | `paid_time_off` → `CalendarDaysIcon` | `retirement_plan` → `BanknotesIcon`

## Project Structure (Actual)

```
backend/src/
  data/mock-jobs.js       ← frozen read-only array
  formatters/salary.js    ← formatSalary()
  formatters/date.js      ← formatRelativeDate()
  routes/jobs.js          ← GET /api/jobs, /api/jobs/:id, /api/metrics
  middleware/errorHandler.js
  server.js

frontend/src/
  components/layout/      ← AppShell, TopHeader, Sidebar
  components/dashboard/   ← MetricCard, MetricsRow, JobCard, JobGrid
  components/shared/      ← StatusBadge, SkillChip, BenefitIcon, BenefitsList
  pages/                  ← DashboardPage, JobDetailPage
  services/jobsApi.js     ← fetch wrappers
  utils/                  ← formatSalary, formatRelativeDate
  hooks/                  ← useJobs, useJobDetail
  constants/              ← statusColors, benefitIcons
```

## Commands

```bash
# Backend development
cd backend && npm run dev        # starts on :3001

# Frontend development
cd frontend && npm run dev       # starts on :5173 (proxies /api/* to :3001)

# Tests
cd backend && npm test
cd frontend && npm test

# Lint
npm run lint   # from each project root
```
<!-- MANUAL ADDITIONS END -->

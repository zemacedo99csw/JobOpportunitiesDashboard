# Implementation Plan: Job Opportunities Dashboard

**Branch**: `001-job-opportunities-dashboard` | **Date**: 2026-04-15 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-job-opportunities-dashboard/spec.md`

**Note**: This file is produced by the `/speckit.plan` command.

## Summary

A read-only web dashboard that surfaces job opportunities to browsers. The landing page presents 4 summary metric cards (Total, Open, Filled, Avg Time to Fill) and a responsive 4-column card grid. Selecting a card deep-links to a full detail page (no modals). A persistent collapsible left sidebar provides icon-only navigation by default; a sticky top header carries the application name "AI Training Dashboard" and logo. The backend is a Node.js + Express API backed by an in-memory mock data module (real database deferred). The frontend is React 19 + Vite + Tailwind CSS with Headless UI, Heroicons, and Recharts.

## Technical Context

**Language/Version**: JavaScript (ES2022+) — Node.js 22 LTS (backend), React 19 (frontend)
**Primary Dependencies**:
- *Frontend*: React 19, React Router 6, Vite 5, Tailwind CSS 3, Headless UI 2, Heroicons 2, Recharts 2, date-fns 3
- *Backend*: Node.js 22 LTS, Express 5, cors, dotenv
**Storage**: In-memory mock data module (JSON array in `backend/src/data/mock-jobs.js`); PostgreSQL planned for Phase 2 (schema defined in `data-model.md`)
**Testing**: Vitest + React Testing Library (frontend); Vitest + Supertest (backend API)
**Target Platform**: Modern web browsers — Chrome 120+, Firefox 122+, Safari 17+, Edge 120+; responsive at ≤640px / 641–1024px / ≥1025px
**Project Type**: Full-stack read-only web application (SPA frontend + REST API backend)
**Performance Goals**: First Contentful Paint < 2 s; Largest Contentful Paint < 3 s; landing page metrics populated within 3 s (SC-002)
**Constraints**: Strictly read-only — no INSERT/UPDATE/DELETE at any layer; no authentication or session management; no modals or overlays; `prefers-color-scheme` dark/light required
**Scale/Scope**: Single-user browsing; low concurrent load (≤100 RPS expected); ~2 pages, ~15 React components

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Read-Only Integrity | ✅ PASS | Backend exposes only `GET` endpoints; no mutation routes planned; mock store is a frozen read-only array |
| II. Visual Excellence & Responsiveness | ✅ PASS | Three breakpoints defined; Tailwind dark mode via `dark:` classes; CSS transitions on sidebar and card hover |
| III. Standardized Data Formatting | ✅ PASS | `formatSalary(min, max)` → `€{n}k–€{m}k`; `formatRelativeDate(ts)` → relative string; both utilities mandatory at presentation layer |
| IV. No Modal or Popup Windows | ✅ PASS | Detail view is a dedicated route `/jobs/:id`; no `<dialog>`, `<Transition>` overlay, or drawer components for content |
| V. Scope Integrity | ✅ PASS | No auth, no admin, no save/submit, no server-side persisted preferences; YAGNI enforced |

**Pre-design gate:** All 5 principles PASS. No violations. Proceeding to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/001-job-opportunities-dashboard/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── jobs-api.md      # REST API contract
└── tasks.md             # Phase 2 output (/speckit.tasks — NOT created here)
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── data/
│   │   └── mock-jobs.js         # In-memory mock data store (read-only array)
│   ├── formatters/
│   │   ├── salary.js            # formatSalary(min, max) → €{n}k–€{m}k
│   │   └── date.js              # formatRelativeDate(ts) → "2 days ago"
│   ├── routes/
│   │   └── jobs.js              # GET /api/jobs, GET /api/jobs/:id, GET /api/metrics
│   ├── middleware/
│   │   └── errorHandler.js      # 404 + 500 handlers
│   └── server.js                # Express app entry point
├── tests/
│   ├── routes/
│   │   └── jobs.test.js
│   └── formatters/
│       ├── salary.test.js
│       └── date.test.js
├── package.json
└── .env.example

frontend/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.jsx         # Root layout — combines Header + Sidebar + outlet
│   │   │   ├── TopHeader.jsx        # Sticky header with logo + app name
│   │   │   └── Sidebar.jsx          # Collapsible icon/label nav
│   │   ├── dashboard/
│   │   │   ├── MetricCard.jsx       # Single metric summary card
│   │   │   ├── MetricsRow.jsx       # 4-metric horizontal row
│   │   │   ├── JobCard.jsx          # Landing page job card (truncated)
│   │   │   └── JobGrid.jsx          # Responsive 4/2/1 col grid + empty state
│   │   └── shared/
│   │       ├── StatusBadge.jsx      # Color-coded status pill
│   │       ├── SkillChip.jsx        # Single skill tag
│   │       ├── BenefitIcon.jsx      # Icon + aria-label for one benefit
│   │       └── BenefitsList.jsx     # Row of BenefitIcon components
│   ├── pages/
│   │   ├── DashboardPage.jsx        # Landing page (metrics + grid)
│   │   └── JobDetailPage.jsx        # Full detail view (/jobs/:id)
│   ├── services/
│   │   └── jobsApi.js               # fetch wrappers for backend endpoints
│   ├── utils/
│   │   ├── formatSalary.js          # €{n}k–€{m}k formatter (mirrors backend)
│   │   └── formatRelativeDate.js    # Relative time via date-fns
│   ├── hooks/
│   │   ├── useJobs.js               # Custom hook — fetches paginated job list
│   │   └── useJobDetail.js          # Custom hook — fetches single job by id
│   ├── constants/
│   │   ├── statusColors.js          # Status → Tailwind color token map
│   │   └── benefitIcons.js          # Benefit id → Heroicon component map
│   ├── App.jsx                      # Router root
│   ├── main.jsx                     # Vite entry
│   └── index.css                    # Tailwind base directives + custom tokens
├── tests/
│   ├── components/
│   └── utils/
├── public/
│   └── logo.png                     # Placeholder logo (replaced by design team)
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

**Structure Decision**: Option 2 (Web application) — separate `backend/` and `frontend/` top-level directories. The frontend is a Vite SPA; the backend is an Express server. Both are independent npm workspaces. Communication is via REST over `http://localhost:3001` in development (proxied by Vite's `server.proxy`).

## Complexity Tracking

> No Constitution Check violations — this section is intentionally empty.

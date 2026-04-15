# Tasks: Job Opportunities Dashboard

**Input**: Design documents from `/specs/001-job-opportunities-dashboard/`
**Prerequisites**: plan.md ✅ | spec.md ✅ | research.md ✅ | data-model.md ✅ | contracts/jobs-api.md ✅ | quickstart.md ✅

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.
**Tests**: Not included (not explicitly requested in spec).

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no incomplete dependencies)
- **[Story]**: User story this task belongs to (US1–US4)
- Exact file paths are included in every task description

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize both npm workspaces, configure Tailwind, Vite proxy, and environment defaults.

- [x] T001 Initialize backend npm workspace with Express 5, cors, dotenv, nodemon, and Vitest in `backend/package.json`
- [x] T002 Initialize frontend npm workspace with React 19, Vite 5, React Router 6, Tailwind CSS 3, Headless UI 2, Heroicons 2, Recharts 2, date-fns 3, Vitest, and @testing-library/react in `frontend/package.json`
- [x] T003 [P] Configure Tailwind CSS 3 with `darkMode: 'class'` and correct content paths in `frontend/tailwind.config.js`
- [x] T004 [P] Configure Vite 5 dev server — proxy `/api/*` → `http://localhost:3001`, include Vitest config — in `frontend/vite.config.js`
- [x] T005 [P] Create backend environment template with `PORT=3001` and `NODE_ENV=development` in `backend/.env.example`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core data layer, API server, utilities, hooks, constants, and stub frontend shell that every user story depends on.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T006 Create frozen read-only mock jobs array (minimum 8 varied records covering all 4 statuses and all benefit types) in `backend/src/data/mock-jobs.js`
- [x] T007 [P] Implement `formatSalary(min, max)` → `€{n}k–€{m}k` (uses `Math.floor`; returns `"Not specified"` when both null) in `backend/src/formatters/salary.js`
- [x] T008 [P] Implement `formatRelativeDate(ts)` → `"N days ago"` using `date-fns` v3 `formatDistanceToNow` with `addSuffix: true` in `backend/src/formatters/date.js`
- [x] T009 Implement Express 404 and 500 error handler middleware with `{ error: string }` JSON response in `backend/src/middleware/errorHandler.js`
- [x] T010 Implement route handlers for `GET /api/jobs`, `GET /api/jobs/:id` (404 when not found), and `GET /api/metrics` (avg-time-to-fill rounded to nearest whole day) in `backend/src/routes/jobs.js`
- [x] T011 Bootstrap Express 5 app with CORS, JSON body-parser, `/api` routes, and error handler; start server on `process.env.PORT` in `backend/src/server.js`
- [x] T012 [P] Implement `formatSalary(min, max)` presentation utility (mirrors backend logic) in `frontend/src/utils/formatSalary.js`
- [x] T013 [P] Implement `formatRelativeDate(ts)` using `date-fns` v3 `formatDistanceToNow` in `frontend/src/utils/formatRelativeDate.js`
- [x] T014 [P] Create status → Tailwind CSS class pair map (bg + text, dark variants, fallback for unknown status) in `frontend/src/constants/statusColors.js`
- [x] T015 [P] Create benefit identifier → Heroicons 2 outline component map for all 6 benefit types in `frontend/src/constants/benefitIcons.js`
- [x] T016 Create `fetchJobs()`, `fetchJob(id)`, and `fetchMetrics()` fetch wrappers using relative `/api` URLs in `frontend/src/services/jobsApi.js`
- [x] T017 [P] Create `useJobs` hook returning `{ jobs, loading, error }` from `GET /api/jobs` in `frontend/src/hooks/useJobs.js`
- [x] T018 [P] Create `useJobDetail` hook returning `{ job, loading, error }` for a given `id` from `GET /api/jobs/:id` in `frontend/src/hooks/useJobDetail.js`
- [x] T019 [P] Create `useMetrics` hook returning `{ metrics, loading, error }` from `GET /api/metrics` in `frontend/src/hooks/useMetrics.js`
- [x] T020 [P] Add Tailwind base directives (`@tailwind base/components/utilities`) and CSS custom tokens in `frontend/src/index.css`
- [x] T021 Configure React Router 6 routes: `/` → `DashboardPage`, `/jobs/:id` → `JobDetailPage`, wrapped in `AppShell` in `frontend/src/App.jsx`
- [x] T022 Create Vite entry point mounting `<App />` into `#root` with `StrictMode` in `frontend/src/main.jsx`
- [x] T023 Create stub `AppShell` layout component rendering only `<Outlet />` (sidebar and header added in US3/US4 phases) in `frontend/src/components/layout/AppShell.jsx`
- [x] T024 [P] Configure `frontend/index.html` with page title `"AI Training Dashboard"`, charset, and viewport meta tags

**Checkpoint**: Backend API is running on `:3001`; frontend dev server routes are wired; all utilities, constants, hooks, and stub shell are in place — user story implementation can begin.

---

## Phase 3: User Story 1 — Browse Job Opportunities on Landing Page (Priority: P1) 🎯 MVP

**Goal**: Render 4 summary metric cards and a responsive job card grid on the landing page. All card fields visible and correctly formatted without navigating away.

**Independent Test**: Open `http://localhost:5173`; verify 4 metric cards at the top and a 4-column job card grid on desktop. Confirm Job Title, Status badge (color-coded), Role, truncated Description (≤500 chars + ellipsis), Skill chips, Benefit icons, and relative Posted Date are all visible on each card.

- [x] T025 [P] [US1] Implement `StatusBadge` using `statusColors` map with fallback grey for unknown statuses in `frontend/src/components/shared/StatusBadge.jsx`
- [x] T026 [P] [US1] Implement `SkillChip` as a styled pill displaying a single skill name string in `frontend/src/components/shared/SkillChip.jsx`
- [x] T027 [P] [US1] Implement `BenefitIcon` rendering the mapped Heroicons 2 icon with `aria-label` and `title` equal to the benefit display label in `frontend/src/components/shared/BenefitIcon.jsx`
- [x] T028 [US1] Implement `BenefitsList` rendering a row of `BenefitIcon` components; display `"No benefits listed"` when array is empty in `frontend/src/components/shared/BenefitsList.jsx`
- [x] T029 [P] [US1] Implement `MetricCard` displaying label, prominent numeric value, and contextual icon in `frontend/src/components/dashboard/MetricCard.jsx`
- [x] T030 [US1] Implement `MetricsRow` rendering 4 `MetricCard` instances (Total, Open, Filled, Avg Time to Fill) from metrics data in `frontend/src/components/dashboard/MetricsRow.jsx`
- [x] T031 [US1] Implement `JobCard` displaying all required fields; truncate description to 500 chars with trailing ellipsis when exceeded; link entire card to `/jobs/:id` in `frontend/src/components/dashboard/JobCard.jsx`
- [x] T032 [US1] Implement `JobGrid` with `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4` responsive layout; render empty-state message when jobs array is empty in `frontend/src/components/dashboard/JobGrid.jsx`
- [x] T033 [US1] Implement `DashboardPage` composing `MetricsRow` (via `useMetrics`) and `JobGrid` (via `useJobs`) with loading and error states in `frontend/src/pages/DashboardPage.jsx`

**Checkpoint**: Landing page is fully functional end-to-end. Metrics and job cards render correctly in all 3 responsive breakpoints.

---

## Phase 4: User Story 2 — View Full Job Details (Priority: P2)

**Goal**: Clicking a job card navigates to a dedicated full-detail page (no modal) showing all card fields plus Salary, Company Name, Location, Last Updated, Version, and Job ID.

**Independent Test**: Click any job card; verify browser navigates to `/jobs/:id` (no modal/overlay). Confirm full description (no truncation), formatted salary range (`€{n}k–€{m}k`), Company Name, Location, Last Updated (relative), Version, Job ID, and all card fields are visible. Click back; confirm return to landing page.

- [x] T034 [US2] Implement `JobDetailPage` displaying all job fields (full description, formatted salary via `formatSalary`, relative dates via `formatRelativeDate`), a back breadcrumb/button to `/`, and a `"Job not found"` state with link home when `useJobDetail` returns 404 in `frontend/src/pages/JobDetailPage.jsx`

**Checkpoint**: Full detail view is navigable from any job card, deep-linkable by `job_id`, and handles the 404 edge case.

---

## Phase 5: User Story 3 — Navigate Between Pages via Left Menu (Priority: P3)

**Goal**: A persistent collapsible left sidebar shows icons by default and reveals labels on expand, with the active page highlighted and smooth CSS transition.

**Independent Test**: On any page, verify sidebar is in icon-only state on first load. Click the expand control; verify it widens to show text labels with a CSS transition (not an instant jump). Click collapse; verify it returns to icon-only. Confirm active item is highlighted.

- [x] T035 [US3] Implement `Sidebar` component with icon-only collapsed default, expand/collapse toggle via chevron, active route highlight using `NavLink`, smooth CSS `transition-[width]`, and `aria-label` on all icon-only items in `frontend/src/components/layout/Sidebar.jsx`
- [x] T036 [US3] Wire `Sidebar` into `AppShell` with a flex layout so sidebar and main content area share the viewport height in `frontend/src/components/layout/AppShell.jsx`

**Checkpoint**: Sidebar is present on all pages, toggles between icon-only and labeled modes, and highlights the current route.

---

## Phase 6: User Story 4 — Consistent Top Header Across All Pages (Priority: P3)

**Goal**: A sticky top header with the application name "AI Training Dashboard", a logo, and a dark/light mode toggle is visible on every page.

**Independent Test**: Navigate to both `/` and `/jobs/:id`; confirm top header is present on both pages with "AI Training Dashboard", a logo image, and a theme toggle. Confirm header stays visible when scrolling. Verify legibility in both light and dark modes.

- [x] T037 [US4] Implement `TopHeader` with "AI Training Dashboard" text, `<img src="/logo.png" alt="AI Training Dashboard logo">`, dark mode toggle (toggles `dark` class on `<html>`), and `position: sticky; top: 0` in `frontend/src/components/layout/TopHeader.jsx`
- [x] T038 [US4] Complete `AppShell` by integrating `TopHeader` above the sidebar+content flex row, finalizing the persistent shell layout in `frontend/src/components/layout/AppShell.jsx`

**Checkpoint**: All pages share the complete shell: sticky top header + collapsible sidebar + content area via `<Outlet />`.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, dark mode coverage, edge cases, and quickstart validation across all stories.

- [x] T039 [P] Add visible hover (`hover:ring-2`) and focus-visible (`focus-visible:outline`) states to `JobCard` and `Sidebar` nav items in `frontend/src/components/`
- [x] T040 [P] Audit all components for missing `dark:` Tailwind variants; add `dark:bg-*` and `dark:text-*` classes where text or background is unstyled in dark mode in `frontend/src/`
- [x] T041 [P] Create placeholder logo image at `frontend/public/logo.png` (any 32×32 SVG/PNG stand-in per quickstart assumption)
- [x] T042 [P] Verify responsive grid breakpoints render without overlap at 640px, 641px, 1024px, and 1025px using browser DevTools; fix any Grid layout issues in `frontend/src/components/dashboard/JobGrid.jsx`
- [x] T043 Validate all `quickstart.md` test scenarios: start both dev servers, curl all 3 API endpoints, navigate landing → detail → back, toggle dark mode, confirm empty-state and 404 edge cases render correctly

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Requires Phase 1 — **blocks all user stories**
- **US1 (Phase 3)**: Requires Phase 2 — no dependency on US2/US3/US4
- **US2 (Phase 4)**: Requires Phase 2 — no dependency on US1/US3/US4 (uses shared components built in US1, but can be stubbed)
- **US3 (Phase 5)**: Requires Phase 2 — no dependency on US1/US2/US4
- **US4 (Phase 6)**: Requires Phase 3 (US3 Sidebar must be wired to AppShell before TopHeader is integrated)
- **Polish (Phase 7)**: Requires all desired user story phases complete

### User Story Dependencies

| Story | Depends On | Notes |
|-------|-----------|-------|
| US1 (P1) | Phase 2 complete | All shared components built in this phase |
| US2 (P2) | Phase 2 complete | Reuses StatusBadge, SkillChip, BenefitsList from US1 (build US1 first for best results) |
| US3 (P3) | Phase 2 complete | Independent of US1/US2 |
| US4 (P3) | US3 (Phase 5) complete | TopHeader integrated into AppShell after Sidebar is wired |

### Within Each Phase

- Backend server (T011) depends on T006–T010
- Frontend App.jsx routes (T021) depends on T023 (stub AppShell) existing
- BenefitsList (T028) depends on BenefitIcon (T027)
- MetricsRow (T030) depends on MetricCard (T029)
- JobGrid (T032) depends on JobCard (T031)
- DashboardPage (T033) depends on MetricsRow (T030) and JobGrid (T032)
- AppShell US3 update (T036) depends on Sidebar (T035)
- AppShell US4 update (T038) depends on T036 and TopHeader (T037)

---

## Parallel Execution Examples

### Phase 1 — All parallel after T001+T002

```
T001 ──────────────────────────────────── done
T002 ──────────────────────────────────── done
       ├── T003 (tailwind.config.js)      done
       ├── T004 (vite.config.js)          done
       └── T005 (.env.example)            done
```

### Phase 2 — Backend and frontend streams are independent

```
Backend stream:
T006 → T007 [P]  → T009 → T010 → T011
      → T008 [P] ↗

Frontend stream (parallel with backend):
T012 [P] ─┐
T013 [P] ─┤
T014 [P] ─┤→ T016 → T017 [P] ─┐
T015 [P] ─┘         T018 [P] ─┤→ T020 → T021 → T022 → T023 → T024
                    T019 [P] ─┘
```

### Phase 3 — US1 shared components are fully parallel

```
T025 [P] ─┐
T026 [P] ─┤
T027 [P] ─┤→ T028 ─┐
T029 [P] ─┘         ├→ T030 ─┐
                    └→ T031 ──┤→ T032 → T033
                               └─────────┘
```

---

## Implementation Strategy

### Recommended MVP Scope (Phase 1 + 2 + 3 only)

Delivering **User Story 1** (the landing page) constitutes a complete, demo-ready MVP:
- All 3 API endpoints functional with real mock data
- Landing page with metric cards and responsive job card grid
- Status badges, skill chips, benefit icons, relative dates — all working

Total MVP tasks: **T001–T033** (33 tasks)

### Incremental Delivery Order

1. **MVP**: Phases 1–3 (T001–T033) — working landing page end-to-end
2. **+Detail View**: Phase 4 (T034) — full job detail page
3. **+Navigation Shell**: Phases 5–6 (T035–T038) — sidebar + header
4. **+Polish**: Phase 7 (T039–T043) — accessibility, dark mode, edge cases

---

## Task Summary

| Phase | Tasks | User Story | Status |
|-------|-------|-----------|--------|
| Phase 1: Setup | T001–T005 | — | 5 tasks |
| Phase 2: Foundational | T006–T024 | — | 19 tasks |
| Phase 3: US1 Landing Page | T025–T033 | P1 MVP | 9 tasks |
| Phase 4: US2 Job Detail | T034 | P2 | 1 task |
| Phase 5: US3 Left Navigation | T035–T036 | P3 | 2 tasks |
| Phase 6: US4 Top Header | T037–T038 | P3 | 2 tasks |
| Phase 7: Polish | T039–T043 | — | 5 tasks |
| **Total** | **T001–T043** | | **43 tasks** |

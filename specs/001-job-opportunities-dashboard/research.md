# Research: Job Opportunities Dashboard

**Branch**: `001-job-opportunities-dashboard` | **Date**: 2026-04-15
**Phase**: 0 — All unknowns from Technical Context resolved

---

## R-001: React 19 Compatibility with Headless UI 2 and Recharts 2

**Decision**: Use React 19 with Headless UI 2.2+ and Recharts 2.12+.

**Rationale**: Headless UI 2.0 dropped the React 16/17 peer dependency and requires React 18+. Headless UI 2.2 (released alongside Tailwind CSS 4 preview) is confirmed compatible with React 19's concurrent rendering model. Recharts 2.12 ships with explicit React 18/19 peer dependency support. No shims or overrides are needed.

**Alternatives Considered**:
- Radix UI primitives instead of Headless UI — rejected because Headless UI is specified by the user.
- Recharts 3 (alpha) — rejected; unstable API surface; 2.12 is the production-ready release.

---

## R-002: Tailwind CSS 3 vs Tailwind CSS 4

**Decision**: Use Tailwind CSS v3.4 (latest stable in the v3 line).

**Rationale**: Tailwind CSS v4 (alpha/beta as of 2026-04) introduces a completely new engine and configuration API that is incompatible with v3 plugins and tooling. Headless UI 2 and all community component patterns for it are developed against v3. Using v4 would introduce unknown compatibility issues. The v3 `dark:` variant and `@apply` utilities are fully sufficient for all spec requirements (dark mode, responsive grid, custom tokens).

**Alternatives Considered**:
- Tailwind CSS v4 — rejected; incompatible with Headless UI 2 and current Heroicons 2 class conventions.

---

## R-003: Relative Date Formatting Library

**Decision**: Use `date-fns` v3 `formatDistanceToNow` function.

**Rationale**: `date-fns` v3 is tree-shakeable (no side-effects), TypeScript-first, and `formatDistanceToNow` produces exactly the human-readable relative strings required by the constitution ("2 days ago", "3 hours ago"). The native `Intl.RelativeTimeFormat` API is a viable alternative but requires manual bucketing logic (seconds → minutes → hours → days → weeks) and locale-aware rounding, which adds ~40 lines of utility code per function for no practical benefit over the battle-tested library.

**Alternatives Considered**:
- `Intl.RelativeTimeFormat` — viable but verbose; rejected to keep utility code minimal.
- `dayjs` with relativeTime plugin — viable; rejected because `date-fns` matches existing ecosystem conventions and is larger-community standard for React projects.

---

## R-004: In-Memory Mock Data Architecture

**Decision**: A single `mock-jobs.js` module exports a frozen JavaScript array of plain-object job records. All API handlers perform array operations (`.find`, `.filter`, `.reduce`) against this array.

**Rationale**: The constitution mandates read-only data access and states the database will be implemented later. A frozen in-memory array is the simplest substitution layer — it mirrors the exact data shape of the future database without introducing a mock library dependency (e.g., json-server, miragejs). Swapping to a real DB later requires changing only the data-access functions in `routes/jobs.js`, not the API contract or frontend code.

**Schema alignment**: The array object keys match the `snake_case` database column names defined in the constitution and the `data-model.md` schema (`job_id`, `job_title`, `company_name`, `salary_min`, `salary_max`, `posted_at`, `updated_at`, etc.), ensuring the migration to a real DB is non-breaking.

**Alternatives Considered**:
- `json-server` — rejected; adds a runtime dependency and a separate process for a requirement satisfied by a 10-line module.
- SQLite in-memory — rejected; overengineered for mock phase; requires a DB driver dependency.
- MirageJS — rejected; framework-level mock interceptor; inappropriate for a Node/Express backend.

---

## R-005: Vite Dev Proxy for Backend API

**Decision**: Configure `vite.config.js` `server.proxy` to forward `/api/*` requests to `http://localhost:3001` during development.

**Rationale**: Proxying avoids CORS configuration during local development and means all frontend `fetch('/api/…')` calls use relative URLs — the same URL pattern that will work in production when the backend serves the built frontend. No CORS headers are needed in development; the Express server only adds CORS headers for production or cross-origin staging environments.

**Alternatives Considered**:
- Full CORS on every Express response — rejected; unnecessary complexity in dev; CORS should be an explicit production concern.
- Hardcoded localhost URLs in frontend — rejected; breaks production builds without a runtime config system.

---

## R-006: Status Badge Color Tokens

**Decision**: Define status colors as a constant map in `src/constants/statusColors.js`. Each status maps to a Tailwind CSS utility class pair (background + text) using the v3 semantic palette.

| Status | Background token | Text token | Visual |
|--------|-----------------|------------|--------|
| Open | `bg-green-100 dark:bg-green-900/30` | `text-green-700 dark:text-green-400` | Green |
| Filled | `bg-blue-100 dark:bg-blue-900/30` | `text-blue-700 dark:text-blue-400` | Blue |
| Closed | `bg-gray-100 dark:bg-gray-700` | `text-gray-600 dark:text-gray-300` | Grey |
| On Hold | `bg-amber-100 dark:bg-amber-900/30` | `text-amber-700 dark:text-amber-400` | Amber |
| *(unknown)* | `bg-gray-100 dark:bg-gray-700` | `text-gray-500 dark:text-gray-400` | Grey (fallback) |

**Rationale**: Centralising color tokens ensures consistency across `JobCard` and `JobDetailPage` components without duplicating Tailwind classes. The fallback handles the edge case (FR-008 + edge case 6 in spec) where an unrecognised status arrives from the data source.

---

## R-007: Benefit Icon Mapping

**Decision**: Map each supported benefit type to a named Heroicons 2 outline icon component in `src/constants/benefitIcons.js`.

| Benefit | Heroicons component |
|---------|-------------------|
| Health Insurance Coverage | `HeartIcon` |
| Education Assistance | `AcademicCapIcon` |
| Flexible Work Hours | `ClockIcon` |
| Remote Work | `HomeIcon` |
| Paid Time Off | `CalendarDaysIcon` |
| Retirement Plan | `BanknotesIcon` |

**Rationale**: Heroicons 2 ships all six required icon concepts as named outline variants compatible with Tailwind class sizing (`w-5 h-5`). Each `BenefitIcon` wrapper receives the icon component and the benefit label, renders the icon, and attaches `aria-label={label}` and `title={label}` for accessibility (FR-031).

**Alternatives Considered**:
- Custom SVG icons — rejected; unnecessary when Heroicons covers all six concepts exactly.
- react-icons library — rejected; redundant with Heroicons already specified.

---

## R-008: Responsive Card Grid Implementation

**Decision**: Use Tailwind CSS grid utilities: `grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6`.

**Rationale**: The spec requires 1 column (≤640px), 2 columns (641–1024px), 4 columns (≥1025px). Tailwind's `sm:` breakpoint (640px) and `xl:` breakpoint (1280px) are the closest standard breakpoints. Using `xl:` for 4 columns rather than `lg:` (1024px) gives cards sufficient minimum width (≥220px) on typical 1280px desktop displays. A `3` column intermediate step at `lg:` is intentionally omitted (spec requires 4/2/1 explicitly — not 4/3/2/1).

**Constitution alignment**: Three breakpoints (mobile ≤640px, tablet 641–1024px, desktop ≥1025px) are all covered by `grid-cols-1`, `sm:grid-cols-2`, `xl:grid-cols-4`.

---

## R-009: Dark Mode Strategy

**Decision**: Configure Tailwind CSS with `darkMode: 'class'` in `tailwind.config.js`. Read `prefers-color-scheme` on app initialization and set the `dark` class on `<html>`. Provide a toggle button in the top header to override the system preference, persisting the choice to `localStorage`.

**Rationale**: `darkMode: 'class'` gives explicit control over when the dark theme activates, which is required for the optional user toggle (FR-029). Using `media` strategy alone would not support the toggle. The constitution requires `prefers-color-scheme` detection be supported; initialising from `localStorage || window.matchMedia` satisfies both.

**Alternatives Considered**:
- `darkMode: 'media'` only — rejected; cannot support the recommended user-facing toggle.
- CSS custom properties only (no Tailwind dark mode) — rejected; would require overriding Tailwind's utility approach everywhere.

---

## R-010: Salary Formatting Edge Cases

**Decision**: The `formatSalary` utility MUST handle these cases:
- Normal range (`min < max`): `€50k–€75k`
- Equal min/max: `€50k–€50k` (spec edge case — preserve range format)
- Zero values: `€0k–€0k`
- Fractional thousands (e.g., 52500): round down to nearest k → `€52k`
- Missing/null values: return `"Not specified"` (not a raw null)

**Rationale**: The constitution prohibits raw numeric values in the UI. All edge cases must produce a valid formatted string. Rounding down (`Math.floor`) is chosen over `Math.round` to avoid appearing to offer more than the actual minimum salary.

---

## R-011: React Router v6 Deep-Linking for Job Detail

**Decision**: Use React Router 6 with routes `/` (DashboardPage) and `/jobs/:id` (JobDetailPage). The `useParams` hook extracts `id` for the detail fetch.

**Rationale**: React Router 6's `createBrowserRouter` + `RouterProvider` API is the current idiomatic approach and integrates cleanly with React 19 concurrent features. Deep-linking (FR-018) works out-of-the-box with browser history routing; the Vite dev server is configured to serve `index.html` for all non-asset paths (`historyApiFallback`).

**Alternatives Considered**:
- TanStack Router — viable but not in the user-specified stack; rejected to respect stated requirements.
- Hash routing — rejected; produces ugly URLs and is not required for this use case.

---

## R-012: Avg Time to Fill Calculation

**Decision**: Calculate `avg_time_to_fill_days` on the backend in the `GET /api/metrics` endpoint. The formula is: average of `(updated_at − posted_at)` in days across all records where `status = 'Filled'`. Return `0` when no Filled records exist.

**Rationale**: Performing the aggregation server-side keeps the frontend data requirement minimal (no need to ship all records to the client for metric calculation). The formula matches the spec assumption: "`updated_at` represents the last status change date" and Filled status represents a completed placement.

---

## Summary of Resolved Unknowns

| ID | Unknown | Resolved As |
|----|---------|-------------|
| R-001 | React 19 + Headless UI 2 compatibility | Compatible via Headless UI ≥2.2 |
| R-002 | Tailwind v3 vs v4 | Use v3.4 (stable, Headless UI compatible) |
| R-003 | Relative date library | `date-fns` v3 `formatDistanceToNow` |
| R-004 | Mock data architecture | Frozen JS array in `mock-jobs.js` |
| R-005 | Dev API proxy | Vite `server.proxy` → localhost:3001 |
| R-006 | Status badge colors | Defined constant map with dark mode variants |
| R-007 | Benefit icons | Heroicons 2 named components map |
| R-008 | Responsive grid | `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4` |
| R-009 | Dark mode strategy | `darkMode: 'class'` + localStorage toggle |
| R-010 | Salary formatting edges | `Math.floor` + null guard + "Not specified" |
| R-011 | Deep-linking | React Router 6 `createBrowserRouter` |
| R-012 | Avg time to fill | Server-side aggregation in `/api/metrics` |

All 12 research items resolved. Zero NEEDS CLARIFICATION markers remain. Proceeding to Phase 1.

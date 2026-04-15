# Data Model: Job Opportunities Dashboard

**Branch**: `001-job-opportunities-dashboard` | **Date**: 2026-04-15
**Phase**: 1 — Design

---

## Overview

This document defines the data model for the Job Opportunities Dashboard. The current phase uses an in-memory mock data store. All field names, types, and constraints are designed to be directly migratable to a relational database (PostgreSQL recommended for Phase 2) with zero schema changes — the mock layer uses the same `snake_case` column names, types, and value domains.

---

## Entity: `job_opportunities`

Primary entity. Each record represents one job posting.

### Fields

| Column | Type | Nullable | Constraints | Description |
|--------|------|----------|-------------|-------------|
| `job_id` | `VARCHAR(36)` | No | PRIMARY KEY, unique | UUID v4 identifier. Used in deep-link URL `/jobs/:id`. |
| `job_title` | `VARCHAR(200)` | No | NOT NULL | Display title of the position (e.g., "Senior Frontend Developer"). |
| `company_name` | `VARCHAR(200)` | No | NOT NULL | Name of the hiring company. |
| `role` | `VARCHAR(100)` | No | NOT NULL, FK → `job_roles.role_id` | Role category (e.g., "Frontend Developer"). |
| `description` | `TEXT` | No | NOT NULL, length ≥ 1 | Full job description. UI truncates to 500 chars on cards; full text on detail page. |
| `status` | `VARCHAR(20)` | No | NOT NULL, CHECK IN ('Open','Filled','Closed','On Hold') | Lifecycle state of the posting. |
| `salary_min` | `INTEGER` | Yes | CHECK ≥ 0 | Minimum salary in whole currency units (Euro cents omitted). NULL = not disclosed. |
| `salary_max` | `INTEGER` | Yes | CHECK ≥ salary_min | Maximum salary in whole currency units. NULL = not disclosed. |
| `location` | `VARCHAR(200)` | Yes | — | City, country, or "Remote". |
| `required_skills` | `TEXT[]` | No | NOT NULL, length ≥ 0 | Array of skill name strings (e.g., `["React","TypeScript","CSS"]`). Stored as JSONB in PostgreSQL. |
| `benefits` | `TEXT[]` | No | NOT NULL, length ≥ 0 | Array of benefit type identifiers (see `benefit_types` below). Stored as JSONB. |
| `posted_at` | `TIMESTAMPTZ` | No | NOT NULL, DEFAULT NOW() | Timestamp when the posting was first created/published. |
| `updated_at` | `TIMESTAMPTZ` | No | NOT NULL, DEFAULT NOW() | Timestamp of the last record update (e.g., status change). Used for "Last Updated" display and avg-time-to-fill calculation. |
| `version` | `INTEGER` | No | NOT NULL, DEFAULT 1, CHECK ≥ 1 | Positive integer incremented on each update. Display-only metadata in this read-only dashboard. |

### Notes

- `salary_min` and `salary_max` both NULL = salary not disclosed; `formatSalary` returns `"Not specified"`.
- `salary_min = salary_max` is valid (e.g., fixed-rate contract); displayed as `€50k–€50k`.
- `required_skills` and `benefits` are stored as JSON arrays in the mock module and as PostgreSQL `JSONB` columns in the future schema.

### Mock Data Shape (JavaScript)

```js
{
  job_id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",  // UUID string
  job_title: "Senior Frontend Developer",
  company_name: "Acme Corp",
  role: "Frontend Developer",
  description: "We are looking for ...",             // Full text; any length
  status: "Open",                                    // "Open" | "Filled" | "Closed" | "On Hold"
  salary_min: 60000,                                 // Integer, euros
  salary_max: 85000,                                 // Integer, euros
  location: "Lisbon, Portugal",
  required_skills: ["React", "TypeScript", "CSS"],
  benefits: ["health_insurance", "remote_work", "education"],
  posted_at: "2026-03-01T09:00:00.000Z",            // ISO 8601 string
  updated_at: "2026-04-10T14:30:00.000Z",           // ISO 8601 string
  version: 3
}
```

---

## Enumeration: `status`

Fixed value set for `job_opportunities.status`. Stored inline (no separate table needed in Phase 1).

| Value | Display Label | UI Color Class Group |
|-------|--------------|----------------------|
| `Open` | Open | Green |
| `Filled` | Filled | Blue |
| `Closed` | Closed | Grey |
| `On Hold` | On Hold | Amber |

---

## Enumeration: `benefit_types`

Fixed set for Phase 1. Referenced by `job_opportunities.benefits` array elements.

| Identifier | Display Label | Heroicon |
|------------|--------------|----------|
| `health_insurance` | Health Insurance Coverage | `HeartIcon` |
| `education` | Education Assistance | `AcademicCapIcon` |
| `flexible_hours` | Flexible Work Hours | `ClockIcon` |
| `remote_work` | Remote Work | `HomeIcon` |
| `paid_time_off` | Paid Time Off | `CalendarDaysIcon` |
| `retirement_plan` | Retirement Plan | `BanknotesIcon` |

---

## Reference Data: `job_roles`

Pre-defined role categories used in `job_opportunities.role`. Stored as a hardcoded constant in Phase 1.

| Value | Display Label |
|-------|--------------|
| `Frontend Developer` | Frontend Developer |
| `Backend Developer` | Backend Developer |
| `Full-Stack Developer` | Full-Stack Developer |
| `DevOps Engineer` | DevOps Engineer |
| `Data Engineer` | Data Engineer |
| `QA Engineer` | QA Engineer |
| `Product Manager` | Product Manager |
| `UX Designer` | UX Designer |

---

## Derived View: Metrics Summary

Computed at query time from `job_opportunities`. Not stored.

| Field | Derivation |
|-------|-----------|
| `total_opportunities` | `COUNT(*)` from `job_opportunities` |
| `open_opportunities` | `COUNT(*) WHERE status = 'Open'` |
| `filled_opportunities` | `COUNT(*) WHERE status = 'Filled'` |
| `avg_time_to_fill_days` | `AVG( (updated_at − posted_at) in days ) WHERE status = 'Filled'`; returns `0` when no Filled records exist |

---

## State Transitions

```
        ┌─────────────────────────────────┐
        │           (new record)           │
        └──────────────┬──────────────────┘
                       ▼
                    [ Open ]
                  /    |    \
                 /     |     \
                ▼      ▼      ▼
           [Filled] [Closed] [On Hold]
                               |
                               ▼
                            [ Open ]   ← re-opened (future write path)
```

In this read-only dashboard the state machine is documentation only — no transitions are triggered by user action. It informs the display logic: the status badge and color are purely presentational.

---

## Validation Rules (Presentation Layer)

| Field | Card Behavior | Detail Page Behavior |
|-------|--------------|---------------------|
| `description` | Truncate to 500 chars + ellipsis if > 500 | Full text, no truncation |
| `salary_min` / `salary_max` | Not shown | `formatSalary(min, max)` → `€{n}k–€{m}k` or `"Not specified"` |
| `posted_at` | `formatRelativeDate(posted_at)` | `formatRelativeDate(posted_at)` |
| `updated_at` | Not shown | `formatRelativeDate(updated_at)` |
| `benefits` (empty array) | Show "No benefits listed" | Show "No benefits listed" |
| Unknown `status` value | Fallback grey badge with raw text | Fallback grey badge with raw text |

---

## Future PostgreSQL Schema (Phase 2 Reference)

```sql
-- job_opportunities table
CREATE TABLE job_opportunities (
  job_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_title     VARCHAR(200)  NOT NULL,
  company_name  VARCHAR(200)  NOT NULL,
  role          VARCHAR(100)  NOT NULL,
  description   TEXT          NOT NULL,
  status        VARCHAR(20)   NOT NULL CHECK (status IN ('Open','Filled','Closed','On Hold')),
  salary_min    INTEGER       CHECK (salary_min >= 0),
  salary_max    INTEGER       CHECK (salary_max >= salary_min),
  location      VARCHAR(200),
  required_skills JSONB       NOT NULL DEFAULT '[]',
  benefits      JSONB         NOT NULL DEFAULT '[]',
  posted_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  version       INTEGER       NOT NULL DEFAULT 1 CHECK (version >= 1)
);

-- Indexes for dashboard read patterns
CREATE INDEX idx_job_opportunities_status ON job_opportunities(status);
CREATE INDEX idx_job_opportunities_posted_at ON job_opportunities(posted_at DESC);
```

> All queries against this table MUST be read-only SELECT statements. No INSERT, UPDATE, DELETE, or DDL at runtime (Constitution §I).

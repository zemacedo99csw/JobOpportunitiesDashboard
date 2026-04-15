# API Contract: Jobs REST API

**Branch**: `001-job-opportunities-dashboard` | **Date**: 2026-04-15
**Base URL (development)**: `http://localhost:3001/api`
**Base URL (production)**: `/api` (served from same origin as frontend build)

---

## Principles

- All endpoints are **read-only** (`GET` only). No `POST`, `PUT`, `PATCH`, or `DELETE` endpoints exist.
- All responses are `Content-Type: application/json`.
- All timestamps in responses are **ISO 8601 UTC strings** (e.g., `"2026-04-10T14:30:00.000Z"`). Formatting to relative time is performed on the frontend presentation layer.
- All salary values are **raw integers** in Euros in API responses. Formatting to `€{n}k–€{m}k` is performed on the frontend presentation layer.
- Errors always return a JSON body with an `error` field.

---

## Endpoints

### `GET /api/jobs`

Returns the full list of job opportunity records. All fields required for the card grid are included.

**Query Parameters**: None (pagination and search are deferred to Phase 2).

**Success Response — 200 OK**

```json
{
  "data": [
    {
      "job_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "job_title": "Senior Frontend Developer",
      "company_name": "Acme Corp",
      "role": "Frontend Developer",
      "description": "We are looking for an experienced Frontend Developer...",
      "status": "Open",
      "salary_min": 60000,
      "salary_max": 85000,
      "location": "Lisbon, Portugal",
      "required_skills": ["React", "TypeScript", "CSS", "HTML"],
      "benefits": ["health_insurance", "remote_work", "education"],
      "posted_at": "2026-03-01T09:00:00.000Z",
      "updated_at": "2026-04-10T14:30:00.000Z",
      "version": 3
    }
  ],
  "total": 1
}
```

**Response Fields**

| Field | Type | Notes |
|-------|------|-------|
| `data` | `Array<JobRecord>` | Ordered by `posted_at` DESC |
| `total` | `number` | Total count of records returned (equals `data.length` in Phase 1) |

**Error Responses**

| Status | Body | When |
|--------|------|------|
| 500 | `{"error": "Internal server error"}` | Unexpected runtime error |

---

### `GET /api/jobs/:id`

Returns a single job record by its `job_id`. All fields (including those only shown on the detail page) are returned.

**Path Parameters**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | `string (UUID)` | The `job_id` of the job record to retrieve |

**Success Response — 200 OK**

```json
{
  "data": {
    "job_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "job_title": "Senior Frontend Developer",
    "company_name": "Acme Corp",
    "role": "Frontend Developer",
    "description": "We are looking for an experienced Frontend Developer with deep expertise in React...",
    "status": "Open",
    "salary_min": 60000,
    "salary_max": 85000,
    "location": "Lisbon, Portugal",
    "required_skills": ["React", "TypeScript", "CSS", "HTML"],
    "benefits": ["health_insurance", "remote_work", "education"],
    "posted_at": "2026-03-01T09:00:00.000Z",
    "updated_at": "2026-04-10T14:30:00.000Z",
    "version": 3
  }
}
```

**Error Responses**

| Status | Body | When |
|--------|------|------|
| 404 | `{"error": "Job not found"}` | No record with the given `id` exists |
| 500 | `{"error": "Internal server error"}` | Unexpected runtime error |

---

### `GET /api/metrics`

Returns the 4 aggregated metric values for the landing page summary row.

**Query Parameters**: None.

**Success Response — 200 OK**

```json
{
  "data": {
    "total_opportunities": 42,
    "open_opportunities": 18,
    "filled_opportunities": 15,
    "avg_time_to_fill_days": 21
  }
}
```

**Response Fields**

| Field | Type | Notes |
|-------|------|-------|
| `total_opportunities` | `number` | Count of all job records |
| `open_opportunities` | `number` | Count where `status = "Open"` |
| `filled_opportunities` | `number` | Count where `status = "Filled"` |
| `avg_time_to_fill_days` | `number` | Average days from `posted_at` to `updated_at` for Filled records; `0` when no Filled records exist; rounded to nearest whole number |

**Error Responses**

| Status | Body | When |
|--------|------|------|
| 500 | `{"error": "Internal server error"}` | Unexpected runtime error |

---

## Error Format

All error responses share a consistent envelope:

```json
{
  "error": "Human-readable error message"
}
```

---

## Frontend Service Layer

The frontend `services/jobsApi.js` module wraps these endpoints:

```js
// GET /api/jobs
export async function fetchJobs() → { data: JobRecord[], total: number }

// GET /api/jobs/:id
export async function fetchJobById(id) → { data: JobRecord }

// GET /api/metrics
export async function fetchMetrics() → { data: MetricsSummary }
```

All functions throw a typed error on non-2xx HTTP responses. The calling hooks (`useJobs`, `useJobDetail`) handle loading and error states.

---

## JobRecord Type Reference

```ts
interface JobRecord {
  job_id: string;           // UUID
  job_title: string;
  company_name: string;
  role: string;
  description: string;
  status: 'Open' | 'Filled' | 'Closed' | 'On Hold';
  salary_min: number | null;
  salary_max: number | null;
  location: string | null;
  required_skills: string[];
  benefits: string[];       // benefit type identifiers
  posted_at: string;        // ISO 8601
  updated_at: string;       // ISO 8601
  version: number;
}

interface MetricsSummary {
  total_opportunities: number;
  open_opportunities: number;
  filled_opportunities: number;
  avg_time_to_fill_days: number;
}
```

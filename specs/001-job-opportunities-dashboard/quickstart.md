# Quickstart: Job Opportunities Dashboard

**Branch**: `001-job-opportunities-dashboard` | **Date**: 2026-04-15

Get the application running locally in ~5 minutes.

---

## Prerequisites

| Tool | Minimum Version | Check |
|------|----------------|-------|
| Node.js | 22 LTS | `node --version` |
| npm | 10+ | `npm --version` |
| Git | 2.40+ | `git --version` |

---

## Repository Structure

```
JobOpportunitiesDashboard/
├── backend/     ← Node.js + Express API (port 3001)
└── frontend/    ← React 19 + Vite SPA (port 5173)
```

---

## 1. Clone & Install

```bash
# Clone the repository
git clone <repo-url> JobOpportunitiesDashboard
cd JobOpportunitiesDashboard

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

---

## 2. Environment Variables

### Backend

Copy the example environment file:

```bash
cd backend
cp .env.example .env
```

Default `.env.example` contents (safe for local development):

```env
PORT=3001
NODE_ENV=development
```

> No secrets are required for the mock data phase. The backend reads only from the in-memory mock store.

### Frontend

No `.env` file is required for local development. The Vite dev server proxies all `/api/*` requests to `http://localhost:3001` automatically.

---

## 3. Run in Development

Open **two terminals**:

**Terminal 1 — Backend**

```bash
cd backend
npm run dev
```

Expected output:
```
[server] Listening on http://localhost:3001
```

**Terminal 2 — Frontend**

```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
```

Open `http://localhost:5173` in your browser. The landing page should display 4 metric cards and a grid of job opportunity cards.

---

## 4. Verify the API

With the backend running, test the endpoints:

```bash
# All jobs
curl http://localhost:3001/api/jobs

# Single job (replace with a real job_id from the list above)
curl http://localhost:3001/api/jobs/a1b2c3d4-e5f6-7890-abcd-ef1234567890

# Metrics
curl http://localhost:3001/api/metrics
```

---

## 5. Run Tests

**Backend tests**:

```bash
cd backend
npm test
```

**Frontend tests**:

```bash
cd frontend
npm test
```

**Frontend tests (with UI)**:

```bash
cd frontend
npm run test:ui
```

---

## 6. Build for Production

```bash
# Build the frontend bundle
cd frontend
npm run build
# Output: frontend/dist/

# Start backend in production mode (serves API only; static files served separately)
cd ../backend
NODE_ENV=production npm start
```

> In production, serve `frontend/dist/` via a static file server (Nginx, Caddy, or the Express `static` middleware) and point `/api/*` to the backend process.

---

## 7. Dark Mode

The application automatically detects your system color scheme preference (`prefers-color-scheme`). To manually toggle:

- Click the sun/moon icon in the top-right corner of the header.
- The preference is persisted in `localStorage` under the key `theme`.

---

## 8. Key URLs

| URL | Description |
|-----|-------------|
| `http://localhost:5173/` | Landing page — metrics + job card grid |
| `http://localhost:5173/jobs/:id` | Job detail page (replace `:id` with a real job_id) |
| `http://localhost:3001/api/jobs` | Backend: all jobs |
| `http://localhost:3001/api/jobs/:id` | Backend: single job |
| `http://localhost:3001/api/metrics` | Backend: summary metrics |

---

## 9. Mock Data

The mock data is defined in `backend/src/data/mock-jobs.js`. To add or modify job records during development, edit this file directly. The mock store is a plain JavaScript array — no database setup is required.

> When the real database is wired up in Phase 2, the mock module will be swapped out without changes to the API routes or frontend code.

---

## Troubleshooting

| Symptom | Likely Cause | Fix |
|---------|-------------|-----|
| Frontend shows "Failed to fetch" | Backend not running | Start `npm run dev` in `backend/` |
| Port 3001 already in use | Another process | Change `PORT` in `backend/.env` and update Vite proxy in `frontend/vite.config.js` |
| Cards show "NaN" salary | Mock data has non-integer salary | Ensure `salary_min`/`salary_max` are integers or `null` in `mock-jobs.js` |
| Dark mode not working | Browser system preference overridden | Click the toggle in the header or clear `localStorage.theme` |
| Detail page shows "Job not found" | `job_id` in URL doesn't match mock data | Verify the UUID from `GET /api/jobs` and use it in the URL |

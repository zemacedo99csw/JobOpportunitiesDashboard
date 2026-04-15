/**
 * fetch wrappers for the Jobs REST API.
 * Use relative /api URLs — Vite proxies to http://localhost:3001 in dev;
 * served from the same origin in production.
 */

async function request(path) {
  const response = await fetch(path)
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    const error = new Error(body.error || `HTTP ${response.status}`)
    error.status = response.status
    throw error
  }
  return response.json()
}

/** Fetch all job records (sorted by posted_at DESC on the backend). */
export async function fetchJobs() {
  return request('/api/jobs')
}

/** Fetch a single job by its job_id. Throws with error.status === 404 when not found. */
export async function fetchJob(id) {
  return request(`/api/jobs/${id}`)
}

/** Fetch aggregated landing-page metrics. */
export async function fetchMetrics() {
  return request('/api/metrics')
}

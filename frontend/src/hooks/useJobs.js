import { useState, useEffect } from 'react'
import { fetchJobs } from '../services/jobsApi.js'

/**
 * useJobs — fetches the full job list from GET /api/jobs.
 * Returns { jobs, loading, error }
 */
export function useJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchJobs()
      .then(({ data }) => {
        if (!cancelled) setJobs(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { jobs, loading, error }
}

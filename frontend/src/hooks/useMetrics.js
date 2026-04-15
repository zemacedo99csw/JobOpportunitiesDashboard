import { useState, useEffect } from 'react'
import { fetchMetrics } from '../services/jobsApi.js'

/**
 * useMetrics — fetches aggregated metrics from GET /api/metrics.
 * Returns { metrics, loading, error }
 */
export function useMetrics() {
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchMetrics()
      .then(({ data }) => {
        if (!cancelled) setMetrics(data)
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

  return { metrics, loading, error }
}

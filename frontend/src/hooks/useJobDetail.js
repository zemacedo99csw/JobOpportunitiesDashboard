import { useState, useEffect } from 'react'
import { fetchJob } from '../services/jobsApi.js'

/**
 * useJobDetail — fetches a single job by id from GET /api/jobs/:id.
 * Returns { job, loading, error, notFound }
 */
export function useJobDetail(id) {
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    setLoading(true)
    setError(null)
    setNotFound(false)
    fetchJob(id)
      .then(({ data }) => {
        if (!cancelled) setJob(data)
      })
      .catch((err) => {
        if (!cancelled) {
          if (err.status === 404) {
            setNotFound(true)
          } else {
            setError(err.message)
          }
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [id])

  return { job, loading, error, notFound }
}

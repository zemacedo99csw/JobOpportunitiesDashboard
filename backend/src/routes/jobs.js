import { Router } from 'express'
import jobs from '../data/mock-jobs.js'

const router = Router()

/**
 * GET /api/jobs
 * Returns all job records ordered by posted_at DESC.
 */
router.get('/jobs', (req, res) => {
  const sorted = [...jobs].sort(
    (a, b) => new Date(b.posted_at) - new Date(a.posted_at),
  )
  res.json({ data: sorted, total: sorted.length })
})

/**
 * GET /api/jobs/:id
 * Returns a single job record by job_id.
 * 404 when not found.
 */
router.get('/jobs/:id', (req, res) => {
  const job = jobs.find((j) => j.job_id === req.params.id)
  if (!job) {
    return res.status(404).json({ error: 'Job not found' })
  }
  res.json({ data: job })
})

/**
 * GET /api/metrics
 * Returns aggregated metrics derived from the mock data.
 */
router.get('/metrics', (req, res) => {
  const total_opportunities = jobs.length
  const open_opportunities = jobs.filter((j) => j.status === 'Open').length
  const filled_opportunities = jobs.filter((j) => j.status === 'Filled').length

  const filledJobs = jobs.filter((j) => j.status === 'Filled')
  let avg_time_to_fill_days = 0
  if (filledJobs.length > 0) {
    const totalDays = filledJobs.reduce((sum, j) => {
      const diffMs = new Date(j.updated_at) - new Date(j.posted_at)
      return sum + diffMs / (1000 * 60 * 60 * 24)
    }, 0)
    avg_time_to_fill_days = Math.round(totalDays / filledJobs.length)
  }

  res.json({
    data: {
      total_opportunities,
      open_opportunities,
      filled_opportunities,
      avg_time_to_fill_days,
    },
  })
})

export default router

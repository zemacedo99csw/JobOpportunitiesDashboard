import { useJobs } from '../hooks/useJobs.js'
import { useMetrics } from '../hooks/useMetrics.js'
import MetricsRow from '../components/dashboard/MetricsRow.jsx'
import JobGrid from '../components/dashboard/JobGrid.jsx'

/**
 * DashboardPage — landing page.
 * Displays 4 summary metric cards followed by the responsive job card grid.
 */
export default function DashboardPage() {
  const { metrics, loading: metricsLoading, error: metricsError } = useMetrics()
  const { jobs, loading: jobsLoading, error: jobsError } = useJobs()

  return (
    <main className="flex-1 p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
        Job Opportunities
      </h1>

      {/* Metrics row */}
      {metricsError ? (
        <p className="text-sm text-red-600 dark:text-red-400">
          Failed to load metrics: {metricsError}
        </p>
      ) : metricsLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-xl bg-gray-100 dark:bg-gray-700 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <MetricsRow metrics={metrics} />
      )}

      {/* Job card grid */}
      {jobsError ? (
        <p className="text-sm text-red-600 dark:text-red-400">
          Failed to load jobs: {jobsError}
        </p>
      ) : jobsLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-56 rounded-xl bg-gray-100 dark:bg-gray-700 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <JobGrid jobs={jobs} />
      )}
    </main>
  )
}

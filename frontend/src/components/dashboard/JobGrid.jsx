import JobCard from './JobCard.jsx'

/**
 * JobGrid — responsive 4/2/1 column grid of JobCard components.
 * Displays an empty-state message when the jobs array is empty.
 */
export default function JobGrid({ jobs }) {
  if (!jobs || jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-medium text-gray-500 dark:text-gray-400">
          No job opportunities found
        </p>
        <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
          Check back later for new postings.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {jobs.map((job) => (
        <JobCard key={job.job_id} job={job} />
      ))}
    </div>
  )
}

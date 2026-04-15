import { useParams, Link } from 'react-router-dom'
import { useJobDetail } from '../hooks/useJobDetail.js'
import StatusBadge from '../components/shared/StatusBadge.jsx'
import SkillChip from '../components/shared/SkillChip.jsx'
import BenefitsList from '../components/shared/BenefitsList.jsx'
import { formatSalary } from '../utils/formatSalary.js'
import { formatRelativeDate } from '../utils/formatRelativeDate.js'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'

/**
 * JobDetailPage — full detail view for a single job opportunity.
 * Route: /jobs/:id
 */
export default function JobDetailPage() {
  const { id } = useParams()
  const { job, loading, error, notFound } = useJobDetail(id)

  if (loading) {
    return (
      <main className="flex-1 p-6">
        <div className="max-w-3xl mx-auto space-y-4 animate-pulse">
          <div className="h-6 w-32 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-8 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-40 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </main>
    )
  }

  if (notFound) {
    return (
      <main className="flex-1 p-6">
        <div className="max-w-3xl mx-auto text-center py-20">
          <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">
            Job not found
          </p>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            The job you are looking for does not exist or has been removed.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
            Back to all jobs
          </Link>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="flex-1 p-6">
        <p className="text-sm text-red-600 dark:text-red-400">
          Failed to load job: {error}
        </p>
      </main>
    )
  }

  const {
    job_title,
    company_name,
    role,
    description,
    status,
    salary_min,
    salary_max,
    location,
    required_skills,
    benefits,
    posted_at,
    updated_at,
    version,
    job_id,
  } = job

  return (
    <main className="flex-1 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Breadcrumb / back navigation */}
        <nav aria-label="Breadcrumb">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 rounded"
          >
            <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
            All Jobs
          </Link>
        </nav>

        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {job_title}
            </h1>
            <StatusBadge status={status} />
          </div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {role} &middot; {company_name}
          </p>
          {location && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{location}</p>
          )}
        </div>

        {/* Key metadata */}
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 rounded-xl bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700 px-5 py-4">
          <div>
            <dt className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Salary
            </dt>
            <dd className="mt-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
              {formatSalary(salary_min, salary_max)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Posted
            </dt>
            <dd className="mt-1 text-sm text-gray-900 dark:text-gray-100">
              {formatRelativeDate(posted_at)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Last Updated
            </dt>
            <dd className="mt-1 text-sm text-gray-900 dark:text-gray-100">
              {formatRelativeDate(updated_at)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Job ID
            </dt>
            <dd className="mt-1 text-xs font-mono text-gray-700 dark:text-gray-300 break-all">
              {job_id}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Version
            </dt>
            <dd className="mt-1 text-sm text-gray-900 dark:text-gray-100">v{version}</dd>
          </div>
        </dl>

        {/* Description — full text, no truncation */}
        <div className="rounded-xl bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700 px-5 py-4 space-y-2">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
            Description
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
            {description}
          </p>
        </div>

        {/* Required Skills */}
        {required_skills.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
              Required Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {required_skills.map((skill) => (
                <SkillChip key={skill} skill={skill} />
              ))}
            </div>
          </div>
        )}

        {/* Benefits */}
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
            Benefits
          </h2>
          <BenefitsList benefits={benefits} />
        </div>
      </div>
    </main>
  )
}

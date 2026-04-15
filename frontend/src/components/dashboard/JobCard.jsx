import { Link } from 'react-router-dom'
import StatusBadge from '../shared/StatusBadge.jsx'
import SkillChip from '../shared/SkillChip.jsx'
import BenefitsList from '../shared/BenefitsList.jsx'
import { formatRelativeDate } from '../../utils/formatRelativeDate.js'

const MAX_DESCRIPTION = 500

/**
 * JobCard — landing page card for a single job opportunity.
 * Truncates description to 500 characters with trailing ellipsis.
 * Entire card is a link to /jobs/:job_id.
 */
export default function JobCard({ job }) {
  const {
    job_id,
    job_title,
    company_name,
    role,
    description,
    status,
    required_skills,
    benefits,
    posted_at,
  } = job

  const truncated =
    description.length > MAX_DESCRIPTION
      ? `${description.slice(0, MAX_DESCRIPTION)}…`
      : description

  return (
    <Link
      to={`/jobs/${job_id}`}
      className="group flex flex-col rounded-xl bg-white dark:bg-gray-800 shadow-sm ring-1 ring-gray-200 dark:ring-gray-700 p-5 gap-3 transition hover:ring-indigo-400 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
          {job_title}
        </h2>
        <StatusBadge status={status} />
      </div>

      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {role} &middot; {company_name}
      </p>

      <p className="text-sm text-gray-600 dark:text-gray-300 flex-1 leading-relaxed">
        {truncated}
      </p>

      {required_skills.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {required_skills.map((skill) => (
            <SkillChip key={skill} skill={skill} />
          ))}
        </div>
      )}

      <BenefitsList benefits={benefits} />

      <p className="text-xs text-gray-400 dark:text-gray-500 mt-auto">
        Posted {formatRelativeDate(posted_at)}
      </p>
    </Link>
  )
}

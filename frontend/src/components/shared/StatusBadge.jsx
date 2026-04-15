import { getStatusColors } from '../../constants/statusColors.js'

/**
 * StatusBadge — color-coded pill showing a job status value.
 * Falls back to neutral grey for unknown/unrecognised status values.
 */
export default function StatusBadge({ status }) {
  const { bg, text } = getStatusColors(status)
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${bg} ${text}`}
    >
      {status}
    </span>
  )
}

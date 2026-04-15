import { formatDistanceToNow, parseISO } from 'date-fns'

/**
 * formatRelativeDate(timestamp) → "2 days ago"
 * Accepts an ISO 8601 string.
 */
export function formatRelativeDate(timestamp) {
  return formatDistanceToNow(parseISO(timestamp), { addSuffix: true })
}

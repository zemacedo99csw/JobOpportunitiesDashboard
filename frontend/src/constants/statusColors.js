/**
 * Maps job status values to Tailwind CSS class pairs (background + text).
 * Includes dark mode variants.
 * Falls back to neutral grey for any unrecognised status value.
 */
export const statusColors = {
  Open: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-700 dark:text-green-400',
  },
  Filled: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-700 dark:text-blue-400',
  },
  Closed: {
    bg: 'bg-gray-100 dark:bg-gray-700',
    text: 'text-gray-600 dark:text-gray-300',
  },
  'On Hold': {
    bg: 'bg-amber-100 dark:bg-amber-900/30',
    text: 'text-amber-700 dark:text-amber-400',
  },
}

/** Fallback colors for unknown status values */
export const fallbackStatusColors = {
  bg: 'bg-gray-100 dark:bg-gray-700',
  text: 'text-gray-500 dark:text-gray-400',
}

/**
 * Returns the color classes for a given status.
 * Falls back to neutral grey for unknown/undefined values.
 */
export function getStatusColors(status) {
  return statusColors[status] ?? fallbackStatusColors
}

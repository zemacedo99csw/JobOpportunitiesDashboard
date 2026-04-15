/**
 * formatSalary(min, max) → "€{n}k–€{m}k"
 * Uses Math.floor for rounding.
 * Returns "Not specified" when both min and max are null/undefined.
 */
export function formatSalary(min, max) {
  if (min == null && max == null) {
    return 'Not specified'
  }
  const fmt = (n) => `€${Math.floor(n / 1000)}k`
  return `${fmt(min)}–${fmt(max)}`
}

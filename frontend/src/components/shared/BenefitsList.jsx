import BenefitIcon from './BenefitIcon.jsx'

/**
 * BenefitsList — renders a row of BenefitIcon components.
 * Displays "No benefits listed" when the benefits array is empty.
 */
export default function BenefitsList({ benefits }) {
  if (!benefits || benefits.length === 0) {
    return (
      <span className="text-xs text-gray-400 dark:text-gray-500 italic">
        No benefits listed
      </span>
    )
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {benefits.map((id) => (
        <BenefitIcon key={id} benefitId={id} />
      ))}
    </div>
  )
}

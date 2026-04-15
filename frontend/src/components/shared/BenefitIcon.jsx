import { benefitIcons } from '../../constants/benefitIcons.js'

/**
 * BenefitIcon — renders the Heroicons 2 outline icon for a given benefit id.
 * Attaches aria-label and title equal to the benefit display label.
 * Silently renders nothing if the benefit id is unrecognised.
 */
export default function BenefitIcon({ benefitId }) {
  const entry = benefitIcons[benefitId]
  if (!entry) return null
  const { icon: Icon, label } = entry
  return (
    <span
      className="inline-flex items-center justify-center"
      title={label}
      aria-label={label}
    >
      <Icon className="h-5 w-5 text-gray-500 dark:text-gray-400" aria-hidden="true" />
    </span>
  )
}

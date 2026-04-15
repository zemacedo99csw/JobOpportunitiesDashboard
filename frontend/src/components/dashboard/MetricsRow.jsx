import {
  BriefcaseIcon,
  CheckCircleIcon,
  ClockIcon,
  FolderOpenIcon,
} from '@heroicons/react/24/outline'
import MetricCard from './MetricCard.jsx'

/**
 * MetricsRow — renders the 4 summary metric cards for the landing page.
 */
export default function MetricsRow({ metrics }) {
  if (!metrics) return null

  const cards = [
    {
      label: 'Total Opportunities',
      value: metrics.total_opportunities,
      icon: BriefcaseIcon,
      colorClass: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      label: 'Open Opportunities',
      value: metrics.open_opportunities,
      icon: FolderOpenIcon,
      colorClass: 'text-green-600 dark:text-green-400',
    },
    {
      label: 'Filled Opportunities',
      value: metrics.filled_opportunities,
      icon: CheckCircleIcon,
      colorClass: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Avg Time to Fill',
      value: `${metrics.avg_time_to_fill_days} days`,
      icon: ClockIcon,
      colorClass: 'text-amber-600 dark:text-amber-400',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <MetricCard key={card.label} {...card} />
      ))}
    </div>
  )
}

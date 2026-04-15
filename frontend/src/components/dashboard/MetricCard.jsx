/**
 * MetricCard — displays one summary metric: label, prominent value, and icon.
 */
export default function MetricCard({ label, value, icon: Icon, colorClass = 'text-indigo-600 dark:text-indigo-400' }) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white dark:bg-gray-800 px-5 py-4 shadow-sm ring-1 ring-gray-200 dark:ring-gray-700">
      <div className={`flex-shrink-0 rounded-lg bg-gray-50 dark:bg-gray-700 p-2 ${colorClass}`}>
        {Icon && <Icon className="h-6 w-6" aria-hidden="true" />}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
      </div>
    </div>
  )
}

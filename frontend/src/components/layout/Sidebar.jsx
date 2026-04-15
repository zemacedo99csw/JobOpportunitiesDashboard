import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  HomeIcon,
  ChevronDoubleRightIcon,
  ChevronDoubleLeftIcon,
} from '@heroicons/react/24/outline'

const navItems = [
  { to: '/', label: 'Dashboard', icon: HomeIcon, end: true },
]

/**
 * Sidebar — persistent collapsible left navigation.
 * Collapsed by default (icon-only). Expand/collapse with CSS transition.
 * Active page highlighted via NavLink.
 */
export default function Sidebar() {
  const [expanded, setExpanded] = useState(false)

  return (
    <aside
      className={`flex flex-col shrink-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-[width] duration-300 ease-in-out overflow-hidden ${
        expanded ? 'w-52' : 'w-14'
      }`}
      aria-label="Primary navigation"
    >
      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex items-center justify-center h-14 w-full text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
        aria-label={expanded ? 'Collapse navigation' : 'Expand navigation'}
      >
        {expanded ? (
          <ChevronDoubleLeftIcon className="h-5 w-5" aria-hidden="true" />
        ) : (
          <ChevronDoubleRightIcon className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {/* Nav items */}
      <nav className="flex flex-col gap-1 px-1.5 py-2" aria-label="Site pages">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            aria-label={expanded ? undefined : label}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 ${
                isActive
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            {expanded && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

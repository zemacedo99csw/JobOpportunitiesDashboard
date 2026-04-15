import { useEffect, useState } from 'react'
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline'

/**
 * TopHeader — sticky top header displayed on every page.
 * Contains: logo, app name "AI Training Dashboard", dark/light mode toggle.
 * Dark mode toggles the 'dark' class on <html>.
 */
export default function TopHeader() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark')
    }
    return false
  })

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-14 px-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      {/* Logo + App name */}
      <div className="flex items-center gap-3">
        <img
          src="/logo.png"
          alt="AI Training Dashboard logo"
          className="h-7 w-7 rounded object-contain"
        />
        <span className="text-base font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap">
          AI Training Dashboard
        </span>
      </div>

      {/* Dark mode toggle */}
      <button
        type="button"
        onClick={() => setDark((prev) => !prev)}
        className="flex items-center justify-center h-9 w-9 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {dark ? (
          <SunIcon className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MoonIcon className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </header>
  )
}

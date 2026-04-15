/**
 * SkillChip — displays a single skill name as a styled pill.
 */
export default function SkillChip({ skill }) {
  return (
    <span className="inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
      {skill}
    </span>
  )
}

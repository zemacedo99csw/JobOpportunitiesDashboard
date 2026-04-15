import {
  HeartIcon,
  AcademicCapIcon,
  ClockIcon,
  HomeIcon,
  CalendarDaysIcon,
  BanknotesIcon,
} from '@heroicons/react/24/outline'

/**
 * Maps benefit identifier strings to Heroicons 2 outline components and display labels.
 */
export const benefitIcons = {
  health_insurance: {
    icon: HeartIcon,
    label: 'Health Insurance Coverage',
  },
  education: {
    icon: AcademicCapIcon,
    label: 'Education Assistance',
  },
  flexible_hours: {
    icon: ClockIcon,
    label: 'Flexible Work Hours',
  },
  remote_work: {
    icon: HomeIcon,
    label: 'Remote Work',
  },
  paid_time_off: {
    icon: CalendarDaysIcon,
    label: 'Paid Time Off',
  },
  retirement_plan: {
    icon: BanknotesIcon,
    label: 'Retirement Plan',
  },
}

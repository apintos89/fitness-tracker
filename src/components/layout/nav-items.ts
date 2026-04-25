export type NavItem = {
  label: string
  href: string
  icon: string
}

export const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/', icon: 'speed' },
  { label: 'Workouts', href: '/workouts', icon: 'fitness_center' },
  { label: 'Vitals', href: '/vitals', icon: 'monitor_heart' },
  { label: 'Leaderboard', href: '/leaderboard', icon: 'military_tech' },
  { label: 'Settings', href: '/settings', icon: 'tune' },
]

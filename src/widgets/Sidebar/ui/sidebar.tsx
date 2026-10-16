import { NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Главная' },
  { to: '/search', label: 'Поиск' },
  { to: '/favorites', label: 'Избранное' },
]

export function Sidebar() {
  return (
    <aside className="w-full md:w-[240px] shrink-0 border-b md:border-b-0 md:border-r bg-sidebar border-border p-4">
      <nav
        aria-label="Основная навигация"
        className="flex flex-row flex-wrap md:flex-col gap-2"
      >
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 transition-colors duration-200 motion-reduce:transition-none ${
                isActive
                  ? 'bg-surface text-accent'
                  : 'text-secondary hover:text-primary hover:bg-hover'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

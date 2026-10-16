import { NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Главная' },
  { to: '/search', label: 'Поиск' },
  { to: '/favorites', label: 'Избранное' },
]

export function Sidebar() {
  return (
    <aside className="w-56 shrink-0 border-r border-slate-800 p-4">
      <nav aria-label="Основная навигация" className="flex flex-col gap-2">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 ${
                isActive
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-white'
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

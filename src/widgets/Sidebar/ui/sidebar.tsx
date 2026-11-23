import { NavLink } from 'react-router'
import { House, Search, Heart, ListMusic } from 'lucide-react'

type SidebarProps = {
  variant?: 'desktop' | 'mobile'
}

const links = [
  { to: '/', label: 'Главная', icon: House },
  { to: '/search', label: 'Поиск', icon: Search },
  { to: '/favorites', label: 'Избранное', icon: Heart },
  { to: '/playlists', label: 'Плейлисты', icon: ListMusic },
]

export function Sidebar({ variant = 'desktop' }: SidebarProps) {
  const isMobile = variant === 'mobile'

  return (
    <aside
      className={
        isMobile
          ? 'shrink-0 border-t border-border bg-sidebar px-2 pb-[env(safe-area-inset-bottom)] md:hidden'
          : 'hidden w-16 shrink-0 border-r border-border bg-sidebar p-2 md:block xl:w-20 xl:p-4'
      }
    >
      <nav
        aria-label="Основная навигация"
        className={
          isMobile
            ? 'flex items-center justify-around gap-2 py-2'
            : 'flex flex-col items-center gap-3'
        }
      >
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            aria-label={label}
            className={({ isActive }) =>
              `group relative flex min-h-11 min-w-11 flex-col items-center justify-center rounded-xl p-2 transition-colors duration-200 motion-reduce:transition-none ${
                isActive
                  ? 'bg-surface text-accent'
                  : 'text-secondary hover:bg-hover hover:text-primary'
              }`
            }
          >
            <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
            <span
              aria-hidden="true"
              className={
                isMobile
                  ? 'mt-1 text-[11px]'
                  : 'pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg bg-card px-3 py-2 text-sm text-primary group-hover:block group-focus-visible:block'
              }
            >
              {label}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

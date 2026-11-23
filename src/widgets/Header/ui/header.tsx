import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'
import { Input } from '@/shared/ui/Input'

export function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const isSearchPage = pathname === '/search'
  const query = isSearchPage ? (searchParams.get('q') ?? '') : ''

  const handleSearchChange = (value: string) => {
    const nextParams = isSearchPage
      ? new URLSearchParams(searchParams)
      : new URLSearchParams({ type: 'track' })

    if (value.trim()) {
      nextParams.set('q', value)
    } else {
      nextParams.delete('q')
    }

    nextParams.delete('page')

    navigate(
      {
        pathname: '/search',
        search: nextParams.toString() ? `?${nextParams.toString()}` : '',
      },
      { replace: isSearchPage },
    )
  }

  return (
    <header className="flex flex-col gap-3 px-4 py-3 md:h-[72px] md:flex-row md:items-center md:gap-6 md:px-6 md:py-0">
      <Link
        to="/"
        className="shrink-0 text-xl font-bold text-primary hover:text-accent transition-colors duration-200 motion-reduce:transition-none"
      >
        Music Discovery
      </Link>

      <div className="w-full min-w-0 md:max-w-2xl">
        <label htmlFor="header-search" className="sr-only">
          Поиск музыки
        </label>
        <Input
          id="header-search"
          type="search"
          value={query}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder="Что хочешь послушать?"
        />
      </div>
    </header>
  )
}

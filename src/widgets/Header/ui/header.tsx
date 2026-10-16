import { Link } from 'react-router'

export function Header() {
  return (
    <header className="border-b border-border flex h-[72px] items-center px-4 md:px-8">
      <Link
        to="/"
        className="text-xl font-bold text-primary hover:text-accent transition-colors duration-200 motion-reduce:transition-none"
      >
        Music Discovery
      </Link>
    </header>
  )
}

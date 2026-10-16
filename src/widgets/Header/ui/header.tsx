import { Link } from 'react-router'

export function Header() {
  return (
    <header className="border-b border-slate-800 px-6 py-4">
      <Link
        to="/"
        className="text-xl font-bold text-white hover:text-lime-400 transition-colors"
      >
        Music Discovery
      </Link>
    </header>
  )
}

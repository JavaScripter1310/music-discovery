import { Link } from 'react-router'
import { CoverImage } from '@/shared/ui/CoverImage'

type ArtistCardProps = {
  id: string
  name: string
  handle: string
  coverUrl?: string
}

export function ArtistCard({ id, name, handle, coverUrl }: ArtistCardProps) {
  return (
    <article className="min-w-0 rounded-2xl p-3 transition-colors hover:bg-surface focus-within:bg-surface motion-reduce:transition-none">
      <Link
        to={`/artist/${encodeURIComponent(id)}`}
        className="block rounded-xl"
      >
        <CoverImage src={coverUrl} alt="" className="mb-3 rounded-full" />
        <h2 className="truncate text-base font-bold text-primary">{name}</h2>
        <p className="mt-1 truncate text-sm text-secondary">@{handle}</p>
      </Link>
    </article>
  )
}

import { Link } from 'react-router'
import { CoverImage } from '@/shared/ui/CoverImage'

type AlbumCardProps = {
  id: string
  title: string
  artistName: string
  coverUrl?: string
}

export function AlbumCard({ title, artistName, id, coverUrl }: AlbumCardProps) {
  return (
    <article className="min-w-0 rounded-2xl p-3 transition-colors hover:bg-surface focus-within:bg-surface motion-reduce:transition-none">
      <Link
        to={`/album/${encodeURIComponent(id)}`}
        className="block rounded-xl"
      >
        <CoverImage src={coverUrl} alt="" className="mb-3" />
        <h2 className="truncate text-base font-bold text-primary">{title}</h2>
        <p className="mt-1 truncate text-sm text-secondary">{artistName}</p>
      </Link>
    </article>
  )
}

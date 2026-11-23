import { Link } from 'react-router'
import { AlbumCover } from './AlbumCover'

type AlbumCardProps = {
  title: string
  artistName: string
  id?: string
}

export function AlbumCard({ title, artistName, id }: AlbumCardProps) {
  return (
    <article className="rounded-2xl bg-card p-4">
      <div className="mb-4">
        {id ? (
          <AlbumCover key={id} id={id} title={title} artistName={artistName} />
        ) : (
          <div className="flex aspect-square items-center justify-center rounded-xl bg-surface p-4 text-center text-sm text-secondary">
            Обложка пока недоступна
          </div>
        )}
      </div>
      <h2 className="text-base font-bold text-primary">
        {id ? (
          <Link
            to={`/album/${encodeURIComponent(id)}`}
            className="hover:text-accent transition-colors duration-200 motion-reduce:transition-none"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </h2>
      <p className="mt-1 text-sm text-secondary">{artistName}</p>
    </article>
  )
}

import { Link } from 'react-router'

type ArtistCardProps = {
  id?: string
  name: string
}

export function ArtistCard({ id, name }: ArtistCardProps) {
  return (
    <article className="rounded-2xl bg-card p-4">
      <div
        aria-hidden="true"
        className="mb-4 aspect-square rounded-xl bg-[linear-gradient(115deg,#542C65,#AE477E,#EF83D3)]"
      />
      <h2 className="text-base font-bold text-primary">
        {id ? (
          <Link
            to={`/artist/${encodeURIComponent(id)}`}
            className="hover:text-accent transition-colors duration-200 motion-reduce:transition-none"
          >
            {name}
          </Link>
        ) : (
          name
        )}
      </h2>
    </article>
  )
}

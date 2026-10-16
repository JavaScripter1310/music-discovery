type AlbumCardProps = {
  title: string
  artistName: string
}

export function AlbumCard({ title, artistName }: AlbumCardProps) {
  return (
    <article className="rounded-2xl bg-card p-4">
      <div className="mb-4 flex aspect-square items-center justify-center rounded-xl bg-surface p-4 text-center text-sm text-secondary">
        Обложка пока недоступна
      </div>
      <h2 className="text-base font-bold text-primary">{title}</h2>
      <p className="mt-1 text-sm text-secondary">{artistName}</p>
    </article>
  )
}

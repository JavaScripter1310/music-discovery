export type RecordingCardProps = {
  title: string
  artistName: string
}

export function RecordingCard({ title, artistName }: RecordingCardProps) {
  return (
    <article className="rounded-2xl bg-card p-4">
      <h2 className="text-base font-bold text-primary">{title}</h2>
      <p className="mt-1 text-sm text-secondary">{artistName}</p>
    </article>
  )
}

type ArtistCardProps = {
  name: string
}

export function ArtistCard({ name }: ArtistCardProps) {
  return (
    <article className="rounded-2xl bg-card p-4">
      <div
        aria-hidden="true"
        className="mb-4 aspect-square rounded-xl bg-[linear-gradient(115deg,#542C65,#AE477E,#EF83D3)]"
      />
      <h2 className="text-base font-bold text-primary">{name}</h2>
    </article>
  )
}

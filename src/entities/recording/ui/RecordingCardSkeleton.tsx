export const RecordingCardSkeleton = () => {
  return (
    <div className="min-w-0 animate-pulse rounded-2xl bg-card p-3 motion-reduce:animate-none">
      <div className="mb-3 aspect-square rounded-xl bg-surface" />
      <div className="h-5 w-4/5 rounded bg-surface" />
      <div className="mt-2 h-4 w-3/5 rounded bg-surface" />
      <div className="mt-2 h-3 w-1/4 rounded bg-surface" />
      <div className="mt-3 h-11 rounded-xl bg-surface" />
    </div>
  )
}

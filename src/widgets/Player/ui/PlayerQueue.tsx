import { usePlayerStore } from '@/entities/recording'

type PlayerQueueProps = {
  onSelect: (trackId: string) => void
}

export const PlayerQueue = ({ onSelect }: PlayerQueueProps) => {
  const queue = usePlayerStore((state) => state.queue)
  const currentTrack = usePlayerStore((state) => state.currentTrack)

  return (
    <section aria-label="Очередь воспроизведения">
      <h2>Очередь</h2>

      {queue.length === 0 ? (
        <p>Очередь пока пуста</p>
      ) : (
        <ol className="space-y-2">
          {queue.map((track) => (
            <li
              key={track.id}
              aria-current={track.id === currentTrack?.id ? 'true' : undefined}
              className="min-w-0 rounded-xl p-3 hover:bg-hover aria-current:bg-card aria-current:text-accent"
            >
              <button
                type="button"
                onClick={() => onSelect(track.id)}
                className="block min-h-11 w-full min-w-0 text-left"
              >
                <div className="truncate">{track.title}</div>
                <div className="truncate text-sm text-secondary">
                  {track.user.name}
                </div>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

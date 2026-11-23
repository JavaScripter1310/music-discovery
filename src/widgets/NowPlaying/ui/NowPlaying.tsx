import { usePlayerStore } from '@/entities/recording'
import { useState } from 'react'

export function NowPlaying() {
  const currentTrack = usePlayerStore((state) => state.currentTrack)

  const coverUrl =
    currentTrack?.artwork?.['1000x1000'] ||
    currentTrack?.artwork?.['480x480'] ||
    currentTrack?.artwork?.['150x150']

  const [failedCoverUrl, setFailedCoverUrl] = useState<string | null>(null)

  return (
    <aside
      aria-labelledby="now-playing-heading"
      className="hidden w-[300px] shrink-0 overflow-y-auto border-l border-border bg-sidebar p-4 xl:block"
    >
      <h2 id="now-playing-heading" className="text-lg font-bold text-primary">
        Сейчас играет
      </h2>

      {!currentTrack ? (
        <p className="mt-4 text-sm text-secondary">Выбери трек, чтобы начать</p>
      ) : (
        <div className="mt-4">
          {coverUrl && failedCoverUrl !== coverUrl ? (
            <img
              src={coverUrl}
              alt={currentTrack.title}
              onError={() => setFailedCoverUrl(coverUrl)}
              className="mb-4 aspect-square w-full rounded-xl object-cover"
            />
          ) : (
            <div className="mb-4 flex aspect-square w-full items-center justify-center rounded-xl bg-surface p-4 text-center text-sm text-secondary">
              Обложка недоступна
            </div>
          )}

          <p className="break-words font-semibold text-primary">
            {currentTrack.title}
          </p>
          <p className="mt-1 break-words text-sm text-secondary">
            {currentTrack.user.name}
          </p>
        </div>
      )}
    </aside>
  )
}

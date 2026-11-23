import { ScrollingText } from '@/shared/ui/ScrollingText'
import { useState } from 'react'
import { Play, Music2, Pause, Heart } from 'lucide-react'
import { formatDuration } from '@/shared/lib/formatDuration'
import type { ReactNode } from 'react'

export type RecordingCardProps = {
  title: string
  artistName: string
  coverUrl?: string
  duration: number
  disabled: boolean
  onPlay: () => void
  isPlaying: boolean
  isFavorite: boolean
  onToggleFavorite: () => void
  playlistAction?: ReactNode
}

export function RecordingCard({
  title,
  artistName,
  coverUrl,
  duration,
  disabled,
  onPlay,
  isPlaying,
  isFavorite,
  onToggleFavorite,
  playlistAction,
}: RecordingCardProps) {
  const [failedCoverUrl, setFailedCoverUrl] = useState<string | null>(null)

  return (
    <article className="min-w-0 rounded-2xl bg-card p-3 transition-colors duration-200 hover:bg-hover motion-reduce:transition-none">
      <div className="relative mb-3 aspect-square overflow-hidden rounded-xl bg-surface">
        {coverUrl && failedCoverUrl !== coverUrl ? (
          <img
            src={coverUrl}
            alt=""
            loading="lazy"
            onError={() => setFailedCoverUrl(coverUrl)}
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-secondary">
            <Music2 size={32} aria-hidden="true" />
          </div>
        )}

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}: ${title}`}
          className="absolute bottom-3 left-3 inline-flex size-11 items-center justify-center rounded-full bg-surface/90 text-accent hover:bg-card"
        >
          <Heart
            size={20}
            fill={isFavorite ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={onPlay}
          disabled={disabled}
          aria-label={`${isPlaying ? 'Приостановить' : 'Воспроизвести'}: ${title}`}
          className="absolute bottom-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-accent text-app hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPlaying ? (
            <Pause size={20} aria-hidden="true" />
          ) : (
            <Play size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      <h2 className="text-base font-bold text-primary">
        <ScrollingText text={title} />
      </h2>
      <p className="mt-1 truncate text-sm text-secondary">{artistName}</p>
      <p className="mt-1 text-xs text-secondary">
        {formatDuration(duration * 1000)}
      </p>

      {playlistAction && <div className="mt-3">{playlistAction}</div>}
    </article>
  )
}

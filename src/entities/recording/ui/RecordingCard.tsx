import { ScrollingText } from '@/shared/ui/ScrollingText'
import { useState } from 'react'
import { Music2 } from 'lucide-react'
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
  playlistAction,
}: RecordingCardProps) {
  const [failedCoverUrl, setFailedCoverUrl] = useState<string | null>(null)

  return (
    <article
      data-playing={isPlaying}
      className="recording-card relative min-w-0 rounded-2xl bg-transparent p-3 transition-colors duration-200 hover:bg-surface focus-within:bg-surface data-[playing=true]:bg-surface motion-reduce:transition-none"
    >
      <button
        type="button"
        onClick={onPlay}
        disabled={disabled}
        aria-label={`${disabled ? 'Трек недоступен' : isPlaying ? 'Приостановить' : 'Воспроизвести'}: ${title} — ${artistName}`}
        aria-pressed={isPlaying}
        className="absolute inset-0 z-10 cursor-pointer rounded-2xl disabled:cursor-not-allowed"
      />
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
      </div>

      <h2 className="text-base font-bold text-primary">
        <ScrollingText text={title} />
      </h2>
      <p className="mt-1 truncate text-sm text-secondary">{artistName}</p>
      <p className="mt-1 text-xs text-secondary">
        {formatDuration(duration * 1000)}
      </p>

      {playlistAction && (
        <div className="relative z-20 mt-3">{playlistAction}</div>
      )}
    </article>
  )
}

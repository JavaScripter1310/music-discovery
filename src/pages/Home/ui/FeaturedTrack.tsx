import { Link } from 'react-router'
import { Pause, Play } from 'lucide-react'

import type { AudiusTrack } from '@/entities/recording'
import { CoverImage } from '@/shared/ui/CoverImage'
import { Button } from '@/shared/ui/Button'
import { formatDuration } from '@/shared/lib/formatDuration'

type FeaturedTrackProps = {
  track: AudiusTrack
  isPlaying: boolean
  onTogglePlay: () => void
  /** ID секции со всей подборкой, к которой ведёт вторая кнопка. */
  listId: string
}

const heroClassName =
  'relative isolate flex flex-col gap-6 overflow-hidden rounded-[28px] border border-border bg-surface/70 p-6 backdrop-blur-2xl md:flex-row md:items-end md:p-8'

export function FeaturedTrack({
  track,
  isPlaying,
  onTogglePlay,
  listId,
}: FeaturedTrackProps) {
  const coverUrl =
    track.artwork?.['480x480'] ||
    track.artwork?.['1000x1000'] ||
    track.artwork?.['150x150']
  const isAvailable = track.is_streamable && !track.is_stream_gated

  return (
    <section aria-labelledby="featured-track-heading" className={heroClassName}>
      {coverUrl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 scale-150 bg-cover bg-center opacity-30 blur-[80px] saturate-150"
          style={{ backgroundImage: `url("${coverUrl}")` }}
        />
      )}

      <CoverImage
        src={coverUrl}
        alt={`Обложка трека ${track.title}`}
        className="size-40 shrink-0 rounded-2xl shadow-2xl md:size-56"
      />

      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          №1 в популярном
        </p>

        <h2
          id="featured-track-heading"
          className="mt-3 line-clamp-2 break-words text-3xl font-black tracking-tight text-primary md:text-5xl"
        >
          {track.title}
        </h2>

        <p className="mt-3 text-sm text-secondary md:text-base">
          <Link
            to={`/artist/${track.user.id}`}
            className="font-medium text-primary hover:underline"
          >
            {track.user.name}
          </Link>
          {' · '}
          <span className="tabular-nums">
            {formatDuration(track.duration * 1000)}
          </span>
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            onClick={onTogglePlay}
            disabled={!isAvailable}
            className="gap-2"
          >
            {isPlaying ? (
              <Pause size={18} aria-hidden="true" />
            ) : (
              <Play size={18} aria-hidden="true" />
            )}
            {isPlaying ? 'Пауза' : 'Слушать'}
          </Button>

          <a
            href={`#${listId}`}
            className="inline-flex min-h-11 items-center rounded-full border border-border px-6 text-sm font-semibold text-primary transition-colors hover:bg-hover motion-reduce:transition-none"
          >
            Вся подборка
          </a>
        </div>

        {!isAvailable && (
          <p className="mt-3 text-sm text-secondary">
            Трек недоступен для прослушивания в Audius.
          </p>
        )}
      </div>
    </section>
  )
}

export function FeaturedTrackSkeleton() {
  return (
    <div role="status" className={heroClassName}>
      <span className="sr-only">Загружаем трек дня…</span>
      <div
        aria-hidden="true"
        className="size-40 shrink-0 animate-pulse rounded-2xl bg-card motion-reduce:animate-none md:size-56"
      />
      <div aria-hidden="true" className="w-full max-w-md space-y-4">
        <div className="h-3 w-32 animate-pulse rounded bg-card motion-reduce:animate-none" />
        <div className="h-10 w-3/4 animate-pulse rounded bg-card motion-reduce:animate-none" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-card motion-reduce:animate-none" />
      </div>
    </div>
  )
}

import { useQuery } from '@tanstack/react-query'
import { Disc3, TrendingUp } from 'lucide-react'
import {
  getTrendingAudiusTracks,
  RecordingCard,
  RecordingCardSkeleton,
  usePlayerStore,
} from '@/entities/recording'
import { Button } from '@/shared/ui/Button'
import { PlaylistPicker } from '@/entities/playlist'

export function HomePage() {
  const playTrack = usePlayerStore((state) => state.playTrack)
  const setQueue = usePlayerStore((state) => state.setQueue)
  const currentTrackId = usePlayerStore((state) => state.currentTrack?.id)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const pauseTrack = usePlayerStore((state) => state.pauseTrack)

  const trendingQuery = useQuery({
    queryKey: ['audius', 'trending-tracks'],
    queryFn: ({ signal }) => getTrendingAudiusTracks(signal),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })

  const featuredTrack = trendingQuery.data?.[0]

  const coverUrl =
    featuredTrack?.artwork?.['480x480'] ||
    featuredTrack?.artwork?.['1000x1000'] ||
    featuredTrack?.artwork?.['150x150']

  return (
    <div>
      {/* Ambient Hero */}

      <section className="relative isolate overflow-hidden rounded-[28px] border border-border bg-surface/70 p-6 backdrop-blur-2xl md:p-10">
        {coverUrl && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 scale-150 bg-cover bg-center opacity-25 blur-[80px] saturate-150"
            style={{ backgroundImage: `url("${coverUrl}")` }}
          />
        )}

        <Disc3
          aria-hidden="true"
          strokeWidth={0.5}
          className="pointer-events-none absolute -right-10 -top-10 -z-10 size-80 rotate-12 text-accent/10 md:right-8"
        />

        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Открывай новое
        </p>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-primary md:text-5xl">
          У каждой музыки
          <br />
          своя история.
        </h1>

        <p className="mt-4 text-sm text-secondary md:text-base">
          Найди звучание своего настроения.
        </p>
      </section>

      {/* Популярные треки */}

      <section className="mt-8" aria-labelledby="trending-heading">
        <div className="mb-5 flex items-center justify-between">
          <h2
            id="trending-heading"
            className="text-2xl font-bold tracking-tight text-primary"
          >
            Популярное сейчас
          </h2>

          <TrendingUp size={22} className="text-accent" />
        </div>

        {trendingQuery.isLoading && !trendingQuery.data ? (
          <div role="status">
            <span className="sr-only">Загружаем треки…</span>

            <div
              aria-hidden="true"
              className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
            >
              {Array.from({ length: 6 }, (_, index) => (
                <RecordingCardSkeleton key={index} />
              ))}
            </div>
          </div>
        ) : trendingQuery.isError && !trendingQuery.data ? (
          <div
            role="alert"
            className="space-y-3 rounded-2xl border border-border bg-surface/50 p-6"
          >
            <p className="text-sm text-secondary">
              Не удалось загрузить популярные треки
            </p>

            <Button onClick={() => void trendingQuery.refetch()}>
              Повторить
            </Button>
          </div>
        ) : !trendingQuery.data || trendingQuery.data.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface/50 p-8 text-center">
            <p className="text-sm text-secondary">Подборка пока пуста</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {trendingQuery.data.map((track) => (
              <RecordingCard
                key={track.id}
                title={track.title}
                artistName={track.user.name}
                duration={track.duration}
                coverUrl={
                  track.artwork?.['480x480'] ||
                  track.artwork?.['1000x1000'] ||
                  track.artwork?.['150x150']
                }
                disabled={!track.is_streamable || track.is_stream_gated}
                isPlaying={currentTrackId === track.id && isPlaying}
                onPlay={() => {
                  if (currentTrackId === track.id && isPlaying) {
                    pauseTrack()
                    return
                  }

                  setQueue(trendingQuery.data)
                  playTrack(track)
                }}
                playlistAction={
                  <PlaylistPicker trackId={track.id} trackTitle={track.title} />
                }
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

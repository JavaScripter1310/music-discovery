import { useQuery } from '@tanstack/react-query'
import { TrendingUp } from 'lucide-react'
import {
  getTrendingAudiusTracks,
  RecordingCard,
  RecordingCardSkeleton,
  usePlayerStore,
  type AudiusTrack,
} from '@/entities/recording'
import { FeaturedTrack, FeaturedTrackSkeleton } from './FeaturedTrack'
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

  const togglePlay = (track: AudiusTrack) => {
    if (currentTrackId === track.id && isPlaying) {
      pauseTrack()
      return
    }

    setQueue(trendingQuery.data ?? [track])
    playTrack(track)
  }

  return (
    <div>
      <h1 className="sr-only">Главная</h1>

      {trendingQuery.isLoading && !featuredTrack && <FeaturedTrackSkeleton />}

      {featuredTrack && (
        <FeaturedTrack
          track={featuredTrack}
          isPlaying={currentTrackId === featuredTrack.id && isPlaying}
          onTogglePlay={() => togglePlay(featuredTrack)}
          listId="trending"
        />
      )}

      <section
        id="trending"
        className="mt-8 scroll-mt-6"
        aria-labelledby="trending-heading"
      >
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
                onPlay={() => togglePlay(track)}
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

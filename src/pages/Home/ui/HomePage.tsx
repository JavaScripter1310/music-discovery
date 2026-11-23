import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import {
  getTrendingAudiusTracks,
  RecordingCard,
  usePlayerStore,
  useFavoritesStore,
} from '@/entities/recording'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'
import { PlaylistPicker } from '@/entities/playlist'

export function HomePage() {
  const playTrack = usePlayerStore((state) => state.playTrack)
  const setQueue = usePlayerStore((state) => state.setQueue)
  const currentTrackId = usePlayerStore((state) => state.currentTrack?.id)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const pauseTrack = usePlayerStore((state) => state.pauseTrack)
  const favorites = useFavoritesStore((state) => state.tracks)
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

  const trendingQuery = useQuery({
    queryKey: ['audius', 'trending-tracks'],
    queryFn: ({ signal }) => getTrendingAudiusTracks(signal),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })

  return (
    <div>
      <section className="rounded-2xl bg-linear-to-br from-surface via-card to-sidebar p-6 md:p-10">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">
          MUSIC DISCOVERY
        </p>
        <h1 className="mt-2 text-2xl font-bold text-primary md:text-4xl">
          У каждой музыки своя история.
        </h1>
        <p className="mt-3 max-w-xl text-sm text-secondary md:text-base">
          Открывай новую музыку и собирай свою очередь.
        </p>
        <Link
          to="/search?type=track"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-app transition-colors duration-200 hover:bg-accent-soft motion-reduce:transition-none"
        >
          Найти музыку
        </Link>
      </section>

      <section className="mt-10" aria-labelledby="trending-heading">
        <h2
          id="trending-heading"
          className="mb-4 text-xl font-bold text-primary"
        >
          Популярное в Audius
        </h2>

        {trendingQuery.isLoading && !trendingQuery.data ? (
          <Loader />
        ) : trendingQuery.isError ? (
          <div className="space-y-3">
            <p className="text-sm text-secondary">
              Не удалось загрузить популярные треки
            </p>
            <Button onClick={() => void trendingQuery.refetch()}>
              Повторить
            </Button>
          </div>
        ) : !trendingQuery.data || trendingQuery.data.length === 0 ? (
          <p className="text-sm text-secondary">Подборка пока пуста</p>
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
                isFavorite={favorites.some((item) => item.id === track.id)}
                onToggleFavorite={() => toggleFavorite(track)}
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

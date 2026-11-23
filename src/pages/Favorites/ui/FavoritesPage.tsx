import {
  RecordingCard,
  usePlayerStore,
  useFavoritesStore,
} from '@/entities/recording'
import { Link } from 'react-router'
import { PlaylistPicker } from '@/entities/playlist'

export function FavoritesPage() {
  const tracks = useFavoritesStore((state) => state.tracks)
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

  const currentTrackId = usePlayerStore((state) => state.currentTrack?.id)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const playTrack = usePlayerStore((state) => state.playTrack)
  const pauseTrack = usePlayerStore((state) => state.pauseTrack)
  const setQueue = usePlayerStore((state) => state.setQueue)

  return (
    <div>
      <section aria-labelledby="favorites-heading">
        <h1
          id="favorites-heading"
          className="text-2xl font-bold text-primary md:text-3xl"
        >
          Избранное
        </h1>
        <p className="mt-1 text-sm text-secondary">Треков: {tracks.length}</p>

        {tracks.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-surface p-6 text-center md:p-10">
            <p className="text-sm text-secondary md:text-base">
              Здесь появятся треки, которые ты сохранишь
            </p>
            <Link
              to="/search?type=track"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-app transition-colors duration-200 hover:bg-accent-soft motion-reduce:transition-none"
            >
              Найти музыку
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {tracks.map((track) => (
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

                  setQueue(tracks)
                  playTrack(track)
                }}
                isFavorite={true}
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

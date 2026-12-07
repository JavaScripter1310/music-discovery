import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { usePlaylistsStore } from '@/entities/playlist'
import {
  getAudiusTracksByIds,
  RecordingCard,
  usePlayerStore,
  RecordingCardSkeleton,
} from '@/entities/recording'
import { Button } from '@/shared/ui/Button'

export const PlaylistPage = () => {
  const { playlistId } = useParams()

  const playlist = usePlaylistsStore((state) =>
    state.playlists.find((item) => item.id === playlistId),
  )

  const tracksQuery = useQuery({
    queryKey: [
      'audius',
      'playlist-tracks',
      playlistId,
      playlist?.trackIds ?? [],
    ],
    queryFn: ({ signal }) =>
      getAudiusTracksByIds(playlist?.trackIds ?? [], signal),
    enabled: Boolean(playlist?.trackIds.length),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })

  const currentTrackId = usePlayerStore((state) => state.currentTrack?.id)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const playTrack = usePlayerStore((state) => state.playTrack)
  const pauseTrack = usePlayerStore((state) => state.pauseTrack)
  const setQueue = usePlayerStore((state) => state.setQueue)

  const removeTrackFromPlaylist = usePlaylistsStore(
    (state) => state.removeTrackFromPlaylist,
  )

  if (!playlist) {
    return (
      <div>
        <p>Плейлист не найден</p>
        <Link to="/playlists">К списку плейлистов</Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary md:text-3xl">
        {playlist.name}
      </h1>
      <p>Треков: {playlist.trackIds.length}</p>

      {playlist.trackIds.length === 0 && (
        <div className="mt-6 rounded-2xl bg-surface p-6 text-center">
          <p>В этом плейлисте пока нет треков</p>
          <Link to="/search?type=track">Найти музыку</Link>
        </div>
      )}

      {tracksQuery.isLoading && !tracksQuery.data && (
        <div role="status" className="mt-6">
          <span className="sr-only">Загружаем треки…</span>
          <div
            aria-hidden="true"
            className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
          >
            {Array.from(
              { length: Math.min(playlist.trackIds.length, 6) },
              (_, index) => (
                <RecordingCardSkeleton key={index} />
              ),
            )}
          </div>
        </div>
      )}

      {tracksQuery.isError && (
        <div role="alert" className="mt-6 space-y-3">
          <p className="text-error">Не удалось загрузить треки</p>
          <Button
            type="button"
            onClick={() => void tracksQuery.refetch()}
            disabled={tracksQuery.isFetching}
          >
            Попробовать снова
          </Button>
        </div>
      )}

      {tracksQuery.isSuccess &&
        tracksQuery.data.length < playlist.trackIds.length && (
          <p role="status" className="mt-6 text-sm text-secondary">
            Некоторые треки сейчас недоступны в Audius.
          </p>
        )}

      {tracksQuery.data && (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {tracksQuery.data.map((track) => (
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

                setQueue(tracksQuery.data ?? [])
                playTrack(track)
              }}
              playlistAction={
                <Button
                  type="button"
                  onClick={() => removeTrackFromPlaylist(playlist.id, track.id)}
                >
                  Удалить из плейлиста
                </Button>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}

import {
  RecordingCard,
  usePlayerStore,
  useFavoritesStore,
} from '@/entities/recording'
import { Loader } from '@/shared/ui/Loader'
import { useAudiusTrackSearch } from '../model/useAudiusTrackSearch'
import { PlaylistPicker } from '@/entities/playlist'

interface AudiusTrackResultsProps {
  query: string
}

export const AudiusTrackResults = ({ query }: AudiusTrackResultsProps) => {
  const { data, isFetching, isError } = useAudiusTrackSearch(query)
  const playTrack = usePlayerStore((state) => state.playTrack)
  const setQueue = usePlayerStore((state) => state.setQueue)
  const currentTrackId = usePlayerStore((state) => state.currentTrack?.id)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const pauseTrack = usePlayerStore((state) => state.pauseTrack)
  const favorites = useFavoritesStore((state) => state.tracks)
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

  if (isFetching) {
    return <Loader />
  }

  if (isError) {
    return <div>Произошла ошибка при загрузке треков</div>
  }

  if (!data || data.length === 0) {
    return <div>Ничего не нашли</div>
  }

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {data.map((track) => (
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

            setQueue(data)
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
  )
}

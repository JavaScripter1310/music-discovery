import {
  RecordingCard,
  usePlayerStore,
  RecordingCardSkeleton,
} from '@/entities/recording'
import { useAudiusTrackSearch } from '../model/useAudiusTrackSearch'
import { PlaylistPicker } from '@/entities/playlist'
import { Button } from '@/shared/ui/Button'

interface AudiusTrackResultsProps {
  query: string
}

export const AudiusTrackResults = ({ query }: AudiusTrackResultsProps) => {
  const {
    data,
    isFetching,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useAudiusTrackSearch(query)
  const playTrack = usePlayerStore((state) => state.playTrack)
  const setQueue = usePlayerStore((state) => state.setQueue)
  const currentTrackId = usePlayerStore((state) => state.currentTrack?.id)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const pauseTrack = usePlayerStore((state) => state.pauseTrack)

  if (isFetching && !data) {
    return (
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
    )
  }

  if (isError && !data) {
    return (
      <div role="alert" className="mt-6 space-y-3">
        <p className="text-error">Не удалось загрузить треки</p>
        <Button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
        >
          Попробовать снова
        </Button>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return <div>Ничего не нашли</div>
  }

  return (
    <div>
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
            playlistAction={
              <PlaylistPicker trackId={track.id} trackTitle={track.title} />
            }
          />
        ))}
      </div>

      {isFetchNextPageError && (
        <p role="alert" className="mt-4 text-sm text-error">
          Не удалось загрузить следующие треки. Попробуй ещё раз.
        </p>
      )}

      {hasNextPage && (
        <div className="mt-6 flex justify-center">
          <Button
            type="button"
            onClick={() => void fetchNextPage()}
            disabled={isFetching}
          >
            {isFetchingNextPage
              ? 'Загружаем…'
              : isFetchNextPageError
                ? 'Попробовать снова'
                : 'Показать ещё'}
          </Button>
        </div>
      )}
    </div>
  )
}

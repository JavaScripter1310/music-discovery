import { RecordingCard, usePlayerStore } from '@/entities/recording'
import type { AudiusTrack } from '@/entities/recording'
import { PlaylistPicker } from '@/entities/playlist'

export function TrackGrid({ tracks }: { tracks: AudiusTrack[] }) {
  const currentTrackId = usePlayerStore((state) => state.currentTrack?.id)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const playTrack = usePlayerStore((state) => state.playTrack)
  const pauseTrack = usePlayerStore((state) => state.pauseTrack)
  const setQueue = usePlayerStore((state) => state.setQueue)

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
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
          playlistAction={
            <PlaylistPicker trackId={track.id} trackTitle={track.title} />
          }
        />
      ))}
    </div>
  )
}

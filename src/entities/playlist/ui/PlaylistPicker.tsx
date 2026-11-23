import { useState } from 'react'
import { usePlaylistsStore } from '../model/playlistsStore'

type PlaylistPickerProps = {
  trackId: string
  trackTitle: string
}

export function PlaylistPicker({ trackId, trackTitle }: PlaylistPickerProps) {
  const [statusMessage, setStatusMessage] = useState('')

  const playlists = usePlaylistsStore((state) => state.playlists)
  const addTrackToPlaylist = usePlaylistsStore(
    (state) => state.addTrackToPlaylist,
  )

  return (
    <div>
      <select
        value=""
        disabled={playlists.length === 0}
        aria-label={`Добавить ${trackTitle} в плейлист`}
        className="h-11 w-full min-w-0 rounded-xl border border-border bg-surface px-3 text-sm text-primary"
        onChange={(event) => {
          const playlistId = event.target.value
          if (!playlistId) {
            return
          }

          addTrackToPlaylist(playlistId, trackId)
          setStatusMessage('Трек добавлен')
        }}
      >
        <option value="" disabled>
          {playlists.length === 0 ? 'Нет плейлистов' : 'Добавить в плейлист'}
        </option>

        {playlists.map((playlist) => (
          <option
            key={playlist.id}
            value={playlist.id}
            disabled={playlist.trackIds.includes(trackId)}
          >
            {playlist.name}
          </option>
        ))}
      </select>

      {statusMessage && (
        <p role="status" className="mt-1 text-xs text-secondary">
          {statusMessage}
        </p>
      )}
    </div>
  )
}

import { useState } from 'react'
import { usePlaylistsStore } from '@/entities/playlist'
import { Input } from '@/shared/ui/Input'
import { Button } from '@/shared/ui/Button'
import { Link } from 'react-router'

export function PlaylistsPage() {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const playlists = usePlaylistsStore((state) => state.playlists)
  const createPlaylist = usePlaylistsStore((state) => state.createPlaylist)
  const deletePlaylist = usePlaylistsStore((state) => state.deletePlaylist)

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary md:text-3xl">
        Мои плейлисты
      </h1>

      <form
        className="mt-6 max-w-xl space-y-3"
        onSubmit={(event) => {
          event.preventDefault()

          const trimmedName = name.trim()

          if (!trimmedName || trimmedName.length > 60) {
            setError('Введи название от 1 до 60 символов.')
            return
          }

          createPlaylist(trimmedName)
          setName('')
          setError('')
        }}
      >
        <label htmlFor="playlist-name" className="block text-sm text-secondary">
          Название плейлиста
        </label>

        <Input
          id="playlist-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          maxLength={60}
          placeholder="Например, для прогулки"
        />

        {error && (
          <p role="alert" className="text-sm text-error">
            {error}
          </p>
        )}

        <Button type="submit">Создать</Button>
      </form>

      {playlists.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-surface p-6 text-center md:p-10">
          <p className="text-sm text-secondary md:text-base">
            Создай первый плейлист
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {playlists.map((playlist) => (
            <article
              key={playlist.id}
              className="flex flex-col justify-between gap-4 rounded-2xl bg-card p-5"
            >
              <div>
                <h2 className="truncate text-lg font-semibold text-primary">
                  <Link
                    to={`/playlists/${playlist.id}`}
                    className="rounded-sm hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {playlist.name}
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-secondary">
                  Треков: {playlist.trackIds.length}
                </p>
              </div>

              <div className="flex justify-end">
                <Button
                  type="button"
                  onClick={() => deletePlaylist(playlist.id)}
                >
                  Удалить
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

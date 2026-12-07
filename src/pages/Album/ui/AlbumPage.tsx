import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getAlbumById } from '@/entities/album'
import { getAlbumTracks } from '@/entities/recording'
import { TrackGrid } from '@/widgets/TrackGrid'
import { CoverImage } from '@/shared/ui/CoverImage'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'

export function AlbumPage() {
  const { albumId = '' } = useParams<'albumId'>()
  const albumQuery = useQuery({
    queryKey: ['audius', 'album', albumId],
    queryFn: ({ signal }) => getAlbumById(albumId, signal),
    enabled: Boolean(albumId),
    refetchOnWindowFocus: false,
  })
  const tracksQuery = useQuery({
    queryKey: ['audius', 'album-tracks', albumId],
    queryFn: ({ signal }) => getAlbumTracks(albumId, signal),
    enabled: albumQuery.isSuccess,
    refetchOnWindowFocus: false,
  })

  if (albumQuery.isLoading) return <Loader />
  if (albumQuery.isError)
    return (
      <div role="alert" className="space-y-3">
        <p className="text-error">
          Не удалось загрузить альбом. Он может отсутствовать или Audius
          недоступен.
        </p>
        <Button
          disabled={albumQuery.isFetching}
          onClick={() => void albumQuery.refetch()}
        >
          Попробовать снова
        </Button>
        <Link className="block text-accent" to="/search?type=album">
          К поиску альбомов
        </Link>
      </div>
    )
  const album = albumQuery.data
  if (!album) return <p>Альбом не найден</p>

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
        <CoverImage
          src={
            album.artwork?.['1000x1000'] ||
            album.artwork?.['480x480'] ||
            album.artwork?.['150x150']
          }
          alt=""
          className="w-full max-w-60 shrink-0"
        />
        <div className="min-w-0">
          <p className="text-sm text-secondary">Альбом Audius</p>
          <h1 className="mt-2 break-words text-3xl font-bold">
            {album.playlist_name}
          </h1>
          <Link
            className="mt-3 inline-flex min-h-11 items-center text-accent hover:underline"
            to={`/artist/${encodeURIComponent(album.user.id)}`}
          >
            {album.user.name}
          </Link>
          <p className="text-sm text-secondary">Треков: {album.track_count}</p>
          {album.description && (
            <p className="mt-4 max-w-2xl whitespace-pre-line break-words text-secondary">
              {album.description}
            </p>
          )}
        </div>
      </div>

      <section className="mt-10" aria-labelledby="album-tracks-heading">
        <h2 id="album-tracks-heading" className="mb-4 text-2xl font-bold">
          Трек-лист
        </h2>
        {tracksQuery.isLoading && <Loader />}
        {tracksQuery.isError && (
          <div role="alert" className="mb-4 space-y-3">
            <p className="text-error">Не удалось загрузить трек-лист.</p>
            <Button
              disabled={tracksQuery.isFetching}
              onClick={() => void tracksQuery.refetch()}
            >
              Повторить
            </Button>
          </div>
        )}
        {tracksQuery.data?.length === 0 && (
          <p className="text-secondary">Трек-лист пока недоступен.</p>
        )}
        {tracksQuery.data && <TrackGrid tracks={tracksQuery.data} />}
      </section>
    </div>
  )
}

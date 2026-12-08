import { Link, useParams, useSearchParams } from 'react-router'
import { queryOptions, useQuery } from '@tanstack/react-query'
import { getArtistById } from '@/entities/artist'
import { getAlbumsByArtist, AlbumCard } from '@/entities/album'
import { getArtistTracks } from '@/entities/recording'
import { TrackGrid } from '@/widgets/TrackGrid'
import { CoverImage } from '@/shared/ui/CoverImage'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'

export function ArtistPage() {
  const { artistId = '' } = useParams<'artistId'>()
  const [params, setParams] = useSearchParams()
  const number = Number(params.get('page') ?? '1')
  const page = Number.isSafeInteger(number) && number >= 1 ? number : 1
  const albumNumber = Number(params.get('albumsPage') ?? '1')
  const albumsPage =
    Number.isSafeInteger(albumNumber) && albumNumber >= 1 ? albumNumber : 1

  const artistQuery = useQuery({
    queryKey: ['audius', 'artist', artistId],
    queryFn: ({ signal }) => getArtistById(artistId, signal),
    enabled: Boolean(artistId),
    refetchOnWindowFocus: false,
  })
  const albumsPageOptions = (pageNumber: number) =>
    queryOptions({
      queryKey: ['audius', 'artist-albums', artistId, pageNumber],
      queryFn: ({ signal }) =>
        getAlbumsByArtist(artistId, signal, (pageNumber - 1) * 10),
      refetchOnWindowFocus: false,
    })
  const albumsQuery = useQuery({
    ...albumsPageOptions(albumsPage),
    enabled: artistQuery.isSuccess,
  })
  // Audius может вернуть неполную страницу, даже если дальше есть альбомы,
  // поэтому о следующей странице узнаём, загрузив её заранее.
  const nextAlbumsQuery = useQuery({
    ...albumsPageOptions(albumsPage + 1),
    enabled: (albumsQuery.data?.length ?? 0) > 0,
  })
  const hasNextAlbumsPage = (nextAlbumsQuery.data?.length ?? 0) > 0
  const tracksQuery = useQuery({
    queryKey: ['audius', 'artist-tracks', artistId, page],
    queryFn: ({ signal }) => getArtistTracks(artistId, signal, (page - 1) * 10),
    enabled: artistQuery.isSuccess,
    refetchOnWindowFocus: false,
  })

  const changePage = (key: string, next: number) => {
    if (!Number.isSafeInteger(next) || next < 1) return
    const nextParams = new URLSearchParams(params)
    if (next === 1) nextParams.delete(key)
    else nextParams.set(key, String(next))
    setParams(nextParams)
  }

  if (artistQuery.isLoading) return <Loader />
  if (artistQuery.isError)
    return (
      <div role="alert" className="space-y-3">
        <p className="text-error">
          Не удалось загрузить исполнителя. Профиль может отсутствовать или
          Audius недоступен.
        </p>
        <Button
          disabled={artistQuery.isFetching}
          onClick={() => void artistQuery.refetch()}
        >
          Попробовать снова
        </Button>
        <Link className="block text-accent" to="/search?type=artist">
          К поиску исполнителей
        </Link>
      </div>
    )
  const artist = artistQuery.data
  if (!artist) return <p>Исполнитель не найден</p>

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <CoverImage
          src={
            artist.profile_picture?.['480x480'] ||
            artist.profile_picture?.['1000x1000'] ||
            artist.profile_picture?.['150x150']
          }
          alt=""
          className="w-40 shrink-0 rounded-full"
        />
        <div className="min-w-0">
          <p className="text-sm text-secondary">Профиль Audius</p>
          <h1 className="break-words text-3xl font-bold">{artist.name}</h1>
          <p className="mt-2 text-secondary">@{artist.handle}</p>
          {artist.location && (
            <p className="mt-2 text-sm text-secondary">{artist.location}</p>
          )}
          {artist.bio && (
            <p className="mt-4 max-w-2xl whitespace-pre-line break-words text-secondary">
              {artist.bio}
            </p>
          )}
        </div>
      </div>

      <section className="mt-10" aria-labelledby="artist-tracks-heading">
        <h2 id="artist-tracks-heading" className="mb-4 text-2xl font-bold">
          Треки
        </h2>
        {tracksQuery.isLoading && <Loader />}
        {tracksQuery.isError && (
          <div role="alert" className="mb-4 space-y-3">
            <p className="text-error">Не удалось загрузить треки.</p>
            <Button
              disabled={tracksQuery.isFetching}
              onClick={() => void tracksQuery.refetch()}
            >
              Повторить
            </Button>
          </div>
        )}
        {tracksQuery.data?.length === 0 && (
          <p className="text-secondary">На этой странице треков нет.</p>
        )}
        {tracksQuery.data && <TrackGrid tracks={tracksQuery.data} />}
        {tracksQuery.data && (
          <div className="mt-4 flex items-center gap-3">
            <Button
              disabled={page <= 1 || tracksQuery.isFetching}
              onClick={() => changePage('page', page - 1)}
            >
              Назад
            </Button>
            <span className="text-sm text-secondary">Страница {page}</span>
            <Button
              disabled={tracksQuery.isFetching || tracksQuery.data.length < 10}
              onClick={() => changePage('page', page + 1)}
            >
              Вперёд
            </Button>
          </div>
        )}
      </section>

      <section className="mt-10" aria-labelledby="artist-albums-heading">
        <h2 id="artist-albums-heading" className="mb-4 text-2xl font-bold">
          Альбомы
        </h2>
        {albumsQuery.isLoading && <Loader />}
        {albumsQuery.isError && (
          <div role="alert" className="mb-4 space-y-3">
            <p className="text-error">Не удалось загрузить альбомы.</p>
            <Button
              disabled={albumsQuery.isFetching}
              onClick={() => void albumsQuery.refetch()}
            >
              Повторить
            </Button>
          </div>
        )}
        {albumsQuery.data?.length === 0 && (
          <p className="text-secondary">На этой странице альбомов нет.</p>
        )}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {albumsQuery.data?.map((album) => (
            <AlbumCard
              key={album.id}
              id={album.id}
              title={album.playlist_name}
              artistName={album.user.name}
              coverUrl={
                album.artwork?.['480x480'] ||
                album.artwork?.['1000x1000'] ||
                album.artwork?.['150x150']
              }
            />
          ))}
        </div>
        {albumsQuery.data && (
          <div className="mt-4 flex items-center gap-3">
            <Button
              disabled={albumsPage <= 1 || albumsQuery.isFetching}
              onClick={() => changePage('albumsPage', albumsPage - 1)}
            >
              Назад
            </Button>
            <span className="text-sm text-secondary">
              Страница {albumsPage}
            </span>
            <Button
              disabled={albumsQuery.isFetching || !hasNextAlbumsPage}
              onClick={() => changePage('albumsPage', albumsPage + 1)}
            >
              Вперёд
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}

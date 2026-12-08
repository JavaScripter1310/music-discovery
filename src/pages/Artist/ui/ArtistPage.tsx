import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getArtistById } from '@/entities/artist'
import { AlbumCard } from '@/entities/album'
import { TrackGrid } from '@/widgets/TrackGrid'
import { CoverImage } from '@/shared/ui/CoverImage'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'
import { LoadMoreButton } from '@/shared/ui/LoadMoreButton'
import { useArtistAlbums, useArtistTracks } from '../model/useArtistCatalog'

export function ArtistPage() {
  const { artistId = '' } = useParams<'artistId'>()

  const artistQuery = useQuery({
    queryKey: ['audius', 'artist', artistId],
    queryFn: ({ signal }) => getArtistById(artistId, signal),
    enabled: Boolean(artistId),
    refetchOnWindowFocus: false,
  })
  const tracksQuery = useArtistTracks(artistId, artistQuery.isSuccess)
  const albumsQuery = useArtistAlbums(artistId, artistQuery.isSuccess)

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
        {tracksQuery.isError && !tracksQuery.data && (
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
          <p className="text-secondary">У исполнителя пока нет треков.</p>
        )}
        {tracksQuery.data && <TrackGrid tracks={tracksQuery.data} />}
        <LoadMoreButton
          hasNextPage={tracksQuery.hasNextPage}
          isFetchingNextPage={tracksQuery.isFetchingNextPage}
          isError={tracksQuery.isFetchNextPageError}
          disabled={tracksQuery.isFetching}
          onLoadMore={() => void tracksQuery.fetchNextPage()}
          errorText="Не удалось загрузить следующие треки. Попробуй ещё раз."
        />
      </section>

      <section className="mt-10" aria-labelledby="artist-albums-heading">
        <h2 id="artist-albums-heading" className="mb-4 text-2xl font-bold">
          Альбомы
        </h2>
        {albumsQuery.isLoading && <Loader />}
        {albumsQuery.isError && !albumsQuery.data && (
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
          <p className="text-secondary">У исполнителя пока нет альбомов.</p>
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
        <LoadMoreButton
          hasNextPage={albumsQuery.hasNextPage}
          isFetchingNextPage={albumsQuery.isFetchingNextPage}
          isError={albumsQuery.isFetchNextPageError}
          disabled={albumsQuery.isFetching}
          onLoadMore={() => void albumsQuery.fetchNextPage()}
          errorText="Не удалось загрузить следующие альбомы. Попробуй ещё раз."
        />
      </section>
    </div>
  )
}

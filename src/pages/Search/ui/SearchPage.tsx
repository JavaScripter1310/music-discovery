import { useSearchParams } from 'react-router'
import { ArtistCard, getSuggestedArtists } from '@/entities/artist'
import { AlbumCard, getTrendingAlbums } from '@/entities/album'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'
import {
  useMusicSearch,
  useAlbumSearch,
  AudiusTrackResults,
} from '@/features/search-music'
import { useQuery } from '@tanstack/react-query'
import { getTrendingAudiusTracks } from '@/entities/recording'
import { TrackGrid } from '@/widgets/TrackGrid'

type SearchType = 'artist' | 'album' | 'track'
const tabs: { type: SearchType; label: string }[] = [
  { type: 'artist', label: 'Исполнители' },
  { type: 'album', label: 'Альбомы' },
  { type: 'track', label: 'Треки' },
]

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const typeParam = searchParams.get('type')
  const searchType: SearchType =
    typeParam === 'album' || typeParam === 'track' ? typeParam : 'artist'
  const pageParam = Number(searchParams.get('page') ?? '1')
  const page = Number.isSafeInteger(pageParam) && pageParam >= 1 ? pageParam : 1
  const debouncedQuery = useDebounce(query, 500)
  const canShowResults = query.trim().length >= 2
  const ready = canShowResults && query === debouncedQuery
  const artistSearch = useMusicSearch(
    debouncedQuery,
    ready && searchType === 'artist',
    (page - 1) * 10,
  )
  const albumSearch = useAlbumSearch(
    debouncedQuery,
    ready && searchType === 'album',
    (page - 1) * 10,
  )
  // Audius может вернуть неполную страницу альбомов, даже если дальше есть
  // результаты, поэтому о следующей странице узнаём, загрузив её заранее.
  const nextAlbumSearch = useAlbumSearch(
    debouncedQuery,
    ready && searchType === 'album' && (albumSearch.data?.length ?? 0) > 0,
    page * 10,
  )
  const activeSearch = searchType === 'album' ? albumSearch : artistSearch
  const hasNextPage =
    searchType === 'album'
      ? (nextAlbumSearch.data?.length ?? 0) > 0
      : (artistSearch.data?.length ?? 0) >= 10

  const changeType = (type: SearchType) => {
    const params = new URLSearchParams(searchParams)
    params.set('type', type)
    params.delete('page')
    params.delete('albumType')
    setSearchParams(params)
  }

  const changePage = (next: number) => {
    if (!Number.isSafeInteger(next) || next < 1) return
    const params = new URLSearchParams(searchParams)
    if (next === 1) params.delete('page')
    else params.set('page', String(next))
    setSearchParams(params)
  }

  const isEmptyQuery = query.trim().length === 0

  const suggestedTracks = useQuery({
    queryKey: ['audius', 'trending-tracks'],
    queryFn: ({ signal }) => getTrendingAudiusTracks(signal),
    enabled: isEmptyQuery && searchType === 'track',
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })

  const suggestedArtists = useQuery({
    queryKey: ['audius', 'suggested-artists'],
    queryFn: ({ signal }) => getSuggestedArtists(signal),
    enabled: isEmptyQuery && searchType === 'artist',
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })

  const suggestedAlbums = useQuery({
    queryKey: ['audius', 'trending-albums'],
    queryFn: ({ signal }) => getTrendingAlbums(signal),
    enabled: isEmptyQuery && searchType === 'album',
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  })

  return (
    <div>
      <h1 className="text-[32px] font-bold">Что будем искать?</h1>
      {!canShowResults && (
        <p className="mt-2 text-sm text-secondary">
          Введите минимум 2 символа для поиска.
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.type}
            type="button"
            onClick={() => changeType(tab.type)}
            aria-pressed={searchType === tab.type}
            className="min-h-11 rounded-full bg-surface px-4 text-secondary aria-pressed:bg-accent aria-pressed:text-app"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isEmptyQuery && searchType === 'track' && (
        <section className="mt-10" aria-labelledby="suggested-tracks-heading">
          <h2 id="suggested-tracks-heading" className="mb-4 text-xl font-bold">
            Попробуй послушать
          </h2>

          {suggestedTracks.isLoading && <Loader />}

          {suggestedTracks.isError && (
            <div role="alert" className="space-y-3">
              <p className="text-error">Не удалось загрузить подборку.</p>
              <Button
                disabled={suggestedTracks.isFetching}
                onClick={() => void suggestedTracks.refetch()}
              >
                Попробовать снова
              </Button>
            </div>
          )}

          {suggestedTracks.data?.length === 0 && (
            <p className="text-secondary">Подборка пока пуста.</p>
          )}

          {suggestedTracks.data && <TrackGrid tracks={suggestedTracks.data} />}
        </section>
      )}

      {isEmptyQuery && searchType === 'artist' && (
        <section className="mt-10" aria-labelledby="suggested-artists-heading">
          <h2 id="suggested-artists-heading" className="mb-4 text-xl font-bold">
            Попробуй послушать
          </h2>

          {suggestedArtists.isLoading && <Loader />}

          {suggestedArtists.isError && (
            <div role="alert" className="space-y-3">
              <p className="text-error">Не удалось загрузить подборку.</p>
              <Button
                disabled={suggestedArtists.isFetching}
                onClick={() => void suggestedArtists.refetch()}
              >
                Попробовать снова
              </Button>
            </div>
          )}

          {suggestedArtists.data?.length === 0 && (
            <p className="text-secondary">Подборка пока пуста.</p>
          )}

          {suggestedArtists.data && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {suggestedArtists.data.map((artist) => (
                <ArtistCard
                  key={artist.id}
                  id={artist.id}
                  name={artist.name}
                  handle={artist.handle}
                  coverUrl={
                    artist.profile_picture?.['480x480'] ||
                    artist.profile_picture?.['1000x1000'] ||
                    artist.profile_picture?.['150x150']
                  }
                />
              ))}
            </div>
          )}
        </section>
      )}

      {isEmptyQuery && searchType === 'album' && (
        <section className="mt-10" aria-labelledby="suggested-albums-heading">
          <h2 id="suggested-albums-heading" className="mb-4 text-xl font-bold">
            Популярные альбомы
          </h2>

          {suggestedAlbums.isLoading && <Loader />}

          {suggestedAlbums.isError && (
            <div role="alert" className="space-y-3">
              <p className="text-error">Не удалось загрузить подборку.</p>
              <Button
                disabled={suggestedAlbums.isFetching}
                onClick={() => void suggestedAlbums.refetch()}
              >
                Попробовать снова
              </Button>
            </div>
          )}

          {suggestedAlbums.data?.length === 0 && (
            <p className="text-secondary">Подборка пока пуста.</p>
          )}

          {suggestedAlbums.data && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {suggestedAlbums.data.map((album) => (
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
          )}
        </section>
      )}

      {canShowResults && !ready && (
        <div className="mt-10">
          <Loader />
        </div>
      )}
      {ready && searchType === 'track' && (
        <div className="mt-10">
          <AudiusTrackResults query={debouncedQuery} />
        </div>
      )}
      {ready && searchType !== 'track' && (
        <div className="mt-10">
          {activeSearch.isFetching && !activeSearch.data && <Loader />}
          {activeSearch.isError && (
            <div role="alert" className="mb-4 space-y-3">
              <p className="text-error">Не удалось загрузить данные Audius.</p>
              <Button
                disabled={activeSearch.isFetching}
                onClick={() => void activeSearch.refetch()}
              >
                Попробовать снова
              </Button>
            </div>
          )}
          {activeSearch.data?.length === 0 && (
            <p role="status" className="text-secondary">
              Ничего не нашли. Попробуй изменить запрос или вернуться на
              предыдущую страницу.
            </p>
          )}
          {searchType === 'artist' ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {artistSearch.data?.map((artist) => (
                <ArtistCard
                  key={artist.id}
                  id={artist.id}
                  name={artist.name}
                  handle={artist.handle}
                  coverUrl={
                    artist.profile_picture?.['480x480'] ||
                    artist.profile_picture?.['1000x1000'] ||
                    artist.profile_picture?.['150x150']
                  }
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {albumSearch.data?.map((album) => (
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
          )}
          <div className="mt-6 flex items-center gap-3">
            <Button
              onClick={() => changePage(page - 1)}
              disabled={page <= 1 || activeSearch.isFetching}
            >
              Назад
            </Button>
            <span className="text-sm text-secondary">Страница {page}</span>
            <Button
              onClick={() => changePage(page + 1)}
              disabled={
                activeSearch.isFetching || activeSearch.isError || !hasNextPage
              }
            >
              Вперёд
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

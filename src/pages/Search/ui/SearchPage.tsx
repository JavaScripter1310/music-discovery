import { Input } from '@/shared/ui/Input'
import { ArtistCard } from '@/entities/artist'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'
import {
  useMusicSearch,
  useAlbumSearch,
  useRecordingSearch,
} from '@/features/search-music'
import { AlbumCard, formatArtistCredit } from '@/entities/album'
import { RecordingCard } from '@/entities/recording'
import { useSearchParams } from 'react-router'

type SearchType = 'artist' | 'album' | 'track'
export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const typeParam = searchParams.get('type')
  const searchType: SearchType =
    typeParam === 'album' || typeParam === 'track' ? typeParam : 'artist'
  const pageParam = Number(searchParams.get('page') ?? '1')
  const page = Number.isSafeInteger(pageParam) && pageParam >= 1 ? pageParam : 1
  const offset = (page - 1) * 10
  const debouncedQuery = useDebounce(query, 500)
  const artistSearch = useMusicSearch(
    debouncedQuery,
    searchType === 'artist',
    offset,
  )
  const albumSearch = useAlbumSearch(
    debouncedQuery,
    searchType === 'album',
    offset,
  )
  const recordingSearch = useRecordingSearch(
    debouncedQuery,
    searchType === 'track',
    offset,
  )
  const activeSearch = {
    artist: artistSearch,
    album: albumSearch,
    track: recordingSearch,
  }[searchType]

  const { isFetching, isError, refetch } = activeSearch
  const canShowResults = query.trim().length >= 2
  const totalPages = Math.max(
    1,
    Math.ceil((activeSearch.data?.count ?? 0) / 10),
  )
  const handleQueryChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams)
    if (value.trim().length > 0) {
      nextParams.set('q', value)
    } else {
      nextParams.delete('q')
    }
    nextParams.delete('page')
    setSearchParams(nextParams, { replace: true })
  }
  const handleTypeChange = (type: SearchType) => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('type', type)
    nextParams.delete('page')
    setSearchParams(nextParams)
  }
  const handlePageChange = (nextPage: number) => {
    if (!Number.isSafeInteger(nextPage) || nextPage < 1) {
      return
    }
    const nextParams = new URLSearchParams(searchParams)

    if (nextPage === 1) {
      nextParams.delete('page')
    } else {
      nextParams.set('page', String(nextPage))
    }
    setSearchParams(nextParams)
  }
  return (
    <div>
      <h1 className="text-[32px] font-bold">Что будем искать?</h1>
      <div className="mt-8 max-w-xl">
        <label
          htmlFor="music-search"
          className="mb-2 block text-sm text-secondary"
        >
          Поиск музыки
        </label>
        <Input
          id="music-search"
          type="search"
          placeholder="Исполнитель, альбом или композиция..."
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
        />
        {query.trim().length < 2 && (
          <p className="mt-2 text-sm text-secondary">
            Введите минимум 2 символа для поиска.
          </p>
        )}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => handleTypeChange('artist')}
          aria-pressed={searchType === 'artist'}
          className="min-h-11 rounded-full bg-surface px-4 text-secondary aria-pressed:bg-accent aria-pressed:text-app"
        >
          Исполнители
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange('album')}
          aria-pressed={searchType === 'album'}
          className="min-h-11 rounded-full bg-surface px-4 text-secondary aria-pressed:bg-accent aria-pressed:text-app"
        >
          Альбомы
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange('track')}
          aria-pressed={searchType === 'track'}
          className="min-h-11 rounded-full bg-surface px-4 text-secondary aria-pressed:bg-accent aria-pressed:text-app"
        >
          Треки
        </button>
      </div>
      {canShowResults && (
        <div className="mt-10">
          {isFetching && <Loader />}
          {isError && (
            <div>
              <p role="alert" className="mt-4 text-sm text-error">
                Не удалось загрузить данные. Попробуй еще раз.
              </p>
              <Button
                className="mt-3"
                disabled={isFetching}
                onClick={() => void refetch()}
              >
                Повторить
              </Button>
            </div>
          )}
          {searchType === 'artist' &&
            artistSearch.data?.artists.length === 0 &&
            !isFetching && (
              <p role="status" className="mt-4 text-sm text-secondary">
                Ничего не нашли. Попробуй изменить запрос.
              </p>
            )}
          {searchType === 'artist' && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {artistSearch.data?.artists.map((artist) => (
                <ArtistCard key={artist.id} name={artist.name} />
              ))}
            </div>
          )}
          {searchType === 'album' &&
            albumSearch.data?.['release-groups'].length === 0 &&
            !isFetching && (
              <p role="status" className="mt-4 text-sm text-secondary">
                Ничего не нашли. Попробуй изменить запрос.
              </p>
            )}
          {searchType === 'album' && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {albumSearch.data?.['release-groups'].map((album) => (
                <AlbumCard
                  key={album.id}
                  title={album.title}
                  artistName={formatArtistCredit(album['artist-credit'])}
                />
              ))}
            </div>
          )}
          {searchType === 'track' && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {recordingSearch.data?.recordings?.map((recording) => (
                <RecordingCard
                  key={recording.id}
                  title={recording.title}
                  artistName={formatArtistCredit(recording['artist-credit'])}
                />
              ))}
            </div>
          )}
          {searchType === 'track' &&
            recordingSearch.data?.recordings.length === 0 &&
            !isFetching && (
              <p role="status" className="mt-4 text-sm text-secondary">
                Ничего не нашли. Попробуй изменить запрос.
              </p>
            )}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1 || isFetching}
            >
              Назад
            </Button>
            <span className="text-sm text-secondary">
              Страница {page}
              {activeSearch.data && ` из ${totalPages}`}
            </span>
            <Button
              onClick={() => handlePageChange(page + 1)}
              disabled={
                !activeSearch.data ||
                isError ||
                isFetching ||
                page >= totalPages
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

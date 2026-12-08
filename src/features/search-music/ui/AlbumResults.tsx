import { AlbumCard } from '@/entities/album'
import { Button } from '@/shared/ui/Button'
import { Loader } from '@/shared/ui/Loader'
import { LoadMoreButton } from '@/shared/ui/LoadMoreButton'
import { useAlbumSearch } from '../model/useAlbumSearch'

type AlbumResultsProps = {
  query: string
}

export function AlbumResults({ query }: AlbumResultsProps) {
  const {
    data,
    isFetching,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useAlbumSearch(query)

  if (isFetching && !data) return <Loader />

  if (isError && !data) {
    return (
      <div role="alert" className="space-y-3">
        <p className="text-error">Не удалось загрузить альбомы.</p>
        <Button onClick={() => void refetch()} disabled={isFetching}>
          Попробовать снова
        </Button>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <p role="status" className="text-secondary">
        {query.trim()
          ? 'Ничего не нашли. Попробуй изменить запрос.'
          : 'Подборка пока пуста.'}
      </p>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {data.map((album) => (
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
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isError={isFetchNextPageError}
        disabled={isFetching}
        onLoadMore={() => void fetchNextPage()}
        errorText="Не удалось загрузить следующие альбомы. Попробуй ещё раз."
      />
    </div>
  )
}

import { ArtistCard } from '@/entities/artist'
import { Button } from '@/shared/ui/Button'
import { Loader } from '@/shared/ui/Loader'
import { LoadMoreButton } from '@/shared/ui/LoadMoreButton'
import { useArtistSearch } from '../model/useArtistSearch'

type ArtistResultsProps = {
  query: string
}

export function ArtistResults({ query }: ArtistResultsProps) {
  const {
    data,
    isFetching,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useArtistSearch(query)

  if (isFetching && !data) return <Loader />

  if (isError && !data) {
    return (
      <div role="alert" className="space-y-3">
        <p className="text-error">Не удалось загрузить исполнителей.</p>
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
        {data.map((artist) => (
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

      <LoadMoreButton
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isError={isFetchNextPageError}
        disabled={isFetching}
        onLoadMore={() => void fetchNextPage()}
        errorText="Не удалось загрузить следующих исполнителей. Попробуй ещё раз."
      />
    </div>
  )
}

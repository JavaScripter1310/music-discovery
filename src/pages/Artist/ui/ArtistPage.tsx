import { useParams, useSearchParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getArtistById } from '@/entities/artist'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'
import {
  getReleaseGroupsByArtist,
  AlbumCard,
  formatArtistCredit,
} from '@/entities/album'

export function ArtistPage() {
  const { artistId } = useParams<'artistId'>()
  const [searchParams, setSearchParams] = useSearchParams()
  const pageParam = Number(searchParams.get('page') ?? '1')
  const page = Number.isSafeInteger(pageParam) && pageParam >= 1 ? pageParam : 1
  const offset = (page - 1) * 10
  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['artist', artistId],
    enabled: Boolean(artistId),
    queryFn: ({ signal }) => {
      if (!artistId) {
        throw new Error('Не указан ID исполнителя')
      }
      return getArtistById(artistId, signal)
    },
  })
  const discographyQuery = useQuery({
    queryKey: ['artist-release-groups', artistId, offset],
    enabled: Boolean(artistId),
    queryFn: ({ signal }) => {
      if (!artistId) {
        throw new Error('Не указан ID исполнителя')
      }
      return getReleaseGroupsByArtist(artistId, signal, offset)
    },
  })
  const totalPages = Math.max(
    1,
    Math.ceil((discographyQuery.data?.['release-group-count'] ?? 0) / 10),
  )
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

  if (isLoading) {
    return <Loader />
  }
  if (isError) {
    return (
      <div>
        <p role="alert" className="text-sm text-error">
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
    )
  }

  return (
    <div>
      <h1 className="text-[32px] font-bold">{data?.name ?? 'Исполнитель'}</h1>
      <div className="mt-6 space-y-2 text-secondary">
        <p> Страна: {data?.country ?? 'Не указана'}</p>
        <p> Тип: {data?.type ?? 'Не указан'}</p>
        <p>Начало деятельности: {data?.['life-span']?.begin ?? 'Не указано'}</p>
      </div>
      <section className="mt-10">
        <h2 className="text-2xl font-bold">Дискография</h2>
        {discographyQuery.isLoading && <Loader />}
        {discographyQuery.isError && (
          <div>
            <p role="alert" className="mt-4 text-sm text-error">
              Не удалось загрузить дискографию. Попробуй еще раз.
            </p>
            <Button
              className="mt-3"
              disabled={discographyQuery.isFetching}
              onClick={() => void discographyQuery.refetch()}
            >
              Повторить
            </Button>
          </div>
        )}
        {discographyQuery.isSuccess && (
          <p className="mt-6 text-secondary">
            Найдено релизных групп:{' '}
            {discographyQuery.data['release-group-count']}
          </p>
        )}
        {discographyQuery.isSuccess &&
          discographyQuery.data['release-groups'].length === 0 && (
            <p role="status" className="mt-6 text-secondary">
              У этого исполнителя пока нет релизов в каталоге
            </p>
          )}
        {discographyQuery.isSuccess && (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {discographyQuery.data['release-groups'].map((album) => (
              <AlbumCard
                key={album.id}
                id={album.id}
                title={album.title}
                artistName={formatArtistCredit(album['artist-credit'])}
              />
            ))}
          </div>
        )}
        {discographyQuery.isSuccess && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1 || discographyQuery.isFetching}
            >
              Назад
            </Button>
            <span>
              Страница {page} из {totalPages}
            </span>
            <Button
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages || discographyQuery.isFetching}
            >
              Вперед
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}

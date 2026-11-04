import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getArtistById } from '@/entities/artist'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'

export function ArtistPage() {
  const { artistId } = useParams<'artistId'>()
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
    </div>
  )
}

import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getReleaseGroupById, formatArtistCredit } from '@/entities/album'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'

export function AlbumPage() {
  const { albumId } = useParams<'albumId'>()
  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['release-group', albumId],
    queryFn: async ({ signal }) => {
      // 1. Проверяем наличие albumId
      if (!albumId) {
        throw new Error('Не указан ID альбома')
      }

      // 2. Возвращаем результат функции с передачей signal
      return getReleaseGroupById(albumId, signal)
    },
    enabled: Boolean(albumId),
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
      <h1 className="text-[32px] font-bold">{data?.title ?? 'Альбом'}</h1>
      <div className="mt-6 space-y-2 text-secondary">
        <p>Исполнитель: {formatArtistCredit(data?.['artist-credit'])} </p>
        <p>Тип релиза: {data?.['primary-type'] ?? 'Не указан'} </p>
        <p>
          Первый выпуск: {data?.['first-release-date'] ?? 'Дата не указана'}
        </p>
      </div>
    </div>
  )
}

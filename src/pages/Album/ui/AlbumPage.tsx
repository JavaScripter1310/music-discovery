import { useParams, useSearchParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import {
  getReleaseGroupById,
  formatArtistCredit,
  getReleasesByReleaseGroup,
  getReleaseById,
} from '@/entities/album'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'
import { formatDuration } from '@/shared/lib/formatDuration'

export function AlbumPage() {
  const { albumId } = useParams<'albumId'>()
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedReleaseId = searchParams.get('release')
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
  const releasesQuery = useQuery({
    queryKey: ['release-group-releases', albumId, 0],
    enabled: Boolean(albumId),
    queryFn: async ({ signal }) => {
      if (!albumId) {
        throw new Error('Не указан ID альбома')
      }
      return getReleasesByReleaseGroup(albumId, signal, 0)
    },
  })
  const selectedReleaseQuery = useQuery({
    queryKey: ['release', selectedReleaseId],
    enabled: Boolean(selectedReleaseId),
    queryFn: async ({ signal }) => {
      if (!selectedReleaseId) {
        throw new Error('Не выбрано издание')
      }
      return getReleaseById(selectedReleaseId, signal)
    },
  })
  const handleReleaseSelect = (releaseId: string) => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('release', releaseId)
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
      <h1 className="text-[32px] font-bold">{data?.title ?? 'Альбом'}</h1>
      <div className="mt-6 space-y-2 text-secondary">
        <p>Исполнитель: {formatArtistCredit(data?.['artist-credit'])} </p>
        <p>Тип релиза: {data?.['primary-type'] ?? 'Не указан'} </p>
        <p>
          Первый выпуск: {data?.['first-release-date'] ?? 'Дата не указана'}
        </p>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Издания альбома</h2>

        {releasesQuery.isLoading && <Loader />}
        {releasesQuery.isError && (
          <div>
            <p role="alert" className="mt-4 text-sm text-error">
              Не удалось загрузить издания. Попробуй еще раз.
            </p>
            <Button
              className="mt-3"
              disabled={releasesQuery.isFetching}
              onClick={() => void releasesQuery.refetch()}
            >
              Повторить
            </Button>
          </div>
        )}
        {releasesQuery.isSuccess && (
          <p className="mt-6 text-secondary">
            Найдено изданий: {releasesQuery.data['release-count']}
          </p>
        )}
        {releasesQuery.isSuccess &&
          releasesQuery.data.releases.length === 0 && (
            <p role="status" className="mt-6 text-secondary">
              Для этого альбома пока нет изданий в каталоге.
            </p>
          )}

        {releasesQuery.isSuccess && (
          <ul className="mt-6 space-y-3">
            {releasesQuery.data.releases.map((release) => (
              <li key={release.id} className="rounded-2xl bg-card p-4">
                <p className="font-semibold text-primary">
                  Название: {release.title}
                </p>
                <p className="text-sm text-secondary">
                  Дата выпуска: {release['date'] ?? 'не указана'}
                </p>
                <p className="text-sm text-secondary">
                  Страна выпуска: {release['country'] ?? 'не указана'}
                </p>
                <p className="text-sm text-secondary">
                  Уточнение издания: {release.disambiguation || 'Без уточнения'}
                </p>
                <Button
                  className="mt-3"
                  onClick={() => handleReleaseSelect(release.id)}
                  aria-pressed={selectedReleaseId === release.id}
                >
                  Выбрать издание
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold">Трек-лист</h2>
        {!selectedReleaseId && (
          <p className="mt-4 text-secondary">
            Выбери издание альбома, чтобы посмотреть треки.
          </p>
        )}
        {selectedReleaseQuery.isLoading && <Loader />}
        {selectedReleaseQuery.isError && (
          <div>
            <p role="alert" className="mt-4 text-sm text-error">
              Не удалось загрузить трек-лист. Попробуй еще раз.
            </p>
            <Button
              className="mt-3"
              disabled={selectedReleaseQuery.isFetching}
              onClick={() => void selectedReleaseQuery.refetch()}
            >
              Повторить
            </Button>
          </div>
        )}
        {selectedReleaseQuery.isSuccess &&
          (selectedReleaseQuery.data.media ?? []).every(
            (medium) => (medium.tracks?.length ?? 0) === 0,
          ) && (
            <p role="status" className="mt-4 text-secondary">
              Трек-лист этого издания пока недоступен.
            </p>
          )}
        {selectedReleaseQuery.isSuccess && (
          <div className="mt-6 space-y-6">
            {(selectedReleaseQuery.data.media ?? []).map((medium) => (
              <div key={medium.position}>
                <h3 className="font-bold text-primary">
                  Носитель {medium.position}:{' '}
                  {medium.format ?? 'Формат не указан'}
                </h3>
                <ol className="mt-3 space-y-2">
                  {(medium.tracks ?? []).map((track) => (
                    <li
                      key={track.id}
                      className="rounded-xl bg-surface px-4 py-3 flex items-start justify-between gap-4"
                    >
                      <span>
                        {track.number}. {track.title}
                      </span>
                      <span className="shrink-0 text-sm text-secondary">
                        {formatDuration(track.length)}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

import { Button } from '@/shared/ui/Button'

type PlaybackStatusProps = {
  isLoading: boolean
  hasError: boolean
  onRetry: () => void
  /** Классы сообщения о загрузке: в нижнем и полном плеере оно расположено по-разному. */
  loadingClassName?: string
}

export function PlaybackStatus({
  isLoading,
  hasError,
  onRetry,
  loadingClassName = 'mt-2 text-sm text-secondary',
}: PlaybackStatusProps) {
  if (hasError) {
    return (
      <div role="alert" className="mt-2 space-y-2">
        <p className="text-sm text-error">
          Не удалось воспроизвести трек. Проверь соединение и попробуй снова.
        </p>
        <Button type="button" onClick={onRetry}>
          Попробовать снова
        </Button>
      </div>
    )
  }

  if (isLoading) {
    return (
      <p role="status" className={loadingClassName}>
        Загружаем трек…
      </p>
    )
  }

  return null
}

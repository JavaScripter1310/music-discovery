import { Button } from './Button'

type LoadMoreButtonProps = {
  hasNextPage: boolean
  isFetchingNextPage: boolean
  /** Последняя попытка загрузить следующую порцию завершилась ошибкой. */
  isError: boolean
  disabled?: boolean
  onLoadMore: () => void
  errorText: string
}

export function LoadMoreButton({
  hasNextPage,
  isFetchingNextPage,
  isError,
  disabled = false,
  onLoadMore,
  errorText,
}: LoadMoreButtonProps) {
  return (
    <>
      {isError && (
        <p role="alert" className="mt-4 text-sm text-error">
          {errorText}
        </p>
      )}

      {hasNextPage && (
        <div className="mt-6 flex justify-center">
          <Button type="button" onClick={onLoadMore} disabled={disabled}>
            {isFetchingNextPage
              ? 'Загружаем…'
              : isError
                ? 'Попробовать снова'
                : 'Показать ещё'}
          </Button>
        </div>
      )}
    </>
  )
}

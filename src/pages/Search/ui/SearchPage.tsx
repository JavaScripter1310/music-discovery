import { Input } from '@/shared/ui/Input'
import { ArtistCard } from '@/entities/artist'
import { useState } from 'react'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { useMusicSearch } from '@/features/search-music'
import { Loader } from '@/shared/ui/Loader'
import { Button } from '@/shared/ui/Button'

export function SearchPage() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 500)
  const { data, isFetching, isError, refetch } = useMusicSearch(debouncedQuery)
  const canShowResults = query.trim().length >= 2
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
          onChange={(event) => setQuery(event.target.value)}
        />
        {query.trim().length < 2 && (
          <p className="mt-2 text-sm text-secondary">
            Введите минимум 2 символа для поиска исполнителей.
          </p>
        )}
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
          {data?.artists.length === 0 && !isFetching && (
            <p role="status" className="mt-4 text-sm text-secondary">
              Ничего не нашли. Попробуй изменить запрос.
            </p>
          )}

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {data?.artists.map((artist) => (
              <ArtistCard key={artist.id} name={artist.name} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

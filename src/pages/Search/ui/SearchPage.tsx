import { useSearchParams } from 'react-router'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { Loader } from '@/shared/ui/Loader'
import {
  ArtistResults,
  AlbumResults,
  AudiusTrackResults,
} from '@/features/search-music'

type SearchType = 'artist' | 'album' | 'track'

const tabs: {
  type: SearchType
  label: string
  /** Заголовок подборки, которая показывается при пустом запросе. */
  suggestionsTitle: string
}[] = [
  {
    type: 'artist',
    label: 'Исполнители',
    suggestionsTitle: 'Популярные исполнители',
  },
  { type: 'album', label: 'Альбомы', suggestionsTitle: 'Популярные альбомы' },
  { type: 'track', label: 'Треки', suggestionsTitle: 'Попробуй послушать' },
]

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const typeParam = searchParams.get('type')
  const searchType: SearchType =
    typeParam === 'album' || typeParam === 'track' ? typeParam : 'artist'
  const activeTab = tabs.find((tab) => tab.type === searchType) ?? tabs[0]

  const debouncedQuery = useDebounce(query, 500)
  const isEmptyQuery = query.trim().length === 0
  const canShowResults = query.trim().length >= 2
  const ready = canShowResults && query === debouncedQuery

  // Пустой запрос — подборка популярного, готовый запрос — результаты поиска,
  // иначе (1 символ или ожидание debounce) список не показываем.
  const resultsQuery = isEmptyQuery ? '' : ready ? debouncedQuery : null

  const changeType = (type: SearchType) => {
    const params = new URLSearchParams(searchParams)
    params.set('type', type)
    // Убираем параметры старой постраничной навигации из прежних ссылок.
    params.delete('page')
    params.delete('albumType')
    setSearchParams(params)
  }

  return (
    <div>
      <h1 className="text-[32px] font-bold">Что будем искать?</h1>
      {!canShowResults && (
        <p className="mt-2 text-sm text-secondary">
          Введите минимум 2 символа для поиска.
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.type}
            type="button"
            onClick={() => changeType(tab.type)}
            aria-pressed={searchType === tab.type}
            className="min-h-11 rounded-full bg-surface px-4 text-secondary aria-pressed:bg-accent aria-pressed:text-app"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {canShowResults && !ready && (
        <div className="mt-10">
          <Loader />
        </div>
      )}

      {resultsQuery !== null && (
        <section
          className="mt-10"
          aria-labelledby={isEmptyQuery ? 'suggestions-heading' : undefined}
          aria-label={isEmptyQuery ? undefined : 'Результаты поиска'}
        >
          {isEmptyQuery && (
            <h2 id="suggestions-heading" className="mb-4 text-xl font-bold">
              {activeTab.suggestionsTitle}
            </h2>
          )}

          {searchType === 'artist' && <ArtistResults query={resultsQuery} />}
          {searchType === 'album' && <AlbumResults query={resultsQuery} />}
          {searchType === 'track' && (
            <AudiusTrackResults query={resultsQuery} />
          )}
        </section>
      )}
    </div>
  )
}

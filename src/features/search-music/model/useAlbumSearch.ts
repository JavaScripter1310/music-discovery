import { useInfiniteQuery } from '@tanstack/react-query'
import { getTrendingAlbums, searchAlbums } from '@/entities/album'
import { uniqueById } from '@/shared/lib/uniqueById'

const PAGE_SIZE = 10

/** Пустой запрос — популярные альбомы, иначе — поиск по запросу. */
export function useAlbumSearch(query: string, enabled = true) {
  const term = query.trim()
  const isSuggestions = term.length === 0

  return useInfiniteQuery({
    queryKey: isSuggestions
      ? ['audius', 'albums', 'trending', 'infinite']
      : ['audius', 'albums', 'infinite', term],
    initialPageParam: 0,
    queryFn: ({ signal, pageParam }) =>
      isSuggestions
        ? getTrendingAlbums(signal, pageParam)
        : searchAlbums(term, signal, pageParam),
    // Audius может вернуть неполную порцию, даже если дальше есть альбомы,
    // поэтому смещение считаем по запрошенному количеству, а конец списка —
    // по пустой порции.
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length > 0 ? allPages.length * PAGE_SIZE : undefined,
    select: (data) => uniqueById(data.pages.flat()),
    enabled: enabled && (isSuggestions || term.length >= 2),
    staleTime: isSuggestions ? 1000 * 60 * 5 : 0,
    refetchOnWindowFocus: false,
  })
}

import { useInfiniteQuery } from '@tanstack/react-query'
import {
  getTrendingAudiusTracks,
  searchAudiusTracks,
} from '@/entities/recording'
import { uniqueById } from '@/shared/lib/uniqueById'

const PAGE_SIZE = 20

/** Пустой запрос — популярные треки, иначе — поиск по запросу. */
export function useAudiusTrackSearch(query: string, enabled = true) {
  const term = query.trim()
  const isSuggestions = term.length === 0

  return useInfiniteQuery({
    queryKey: isSuggestions
      ? ['audius', 'tracks', 'trending', 'infinite']
      : ['audius', 'tracks', 'infinite', term],
    initialPageParam: 0,
    queryFn: ({ signal, pageParam }) =>
      isSuggestions
        ? getTrendingAudiusTracks(signal, pageParam, PAGE_SIZE)
        : searchAudiusTracks(term, signal, pageParam),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === PAGE_SIZE ? allPages.length * PAGE_SIZE : undefined,
    select: (data) => uniqueById(data.pages.flat()),
    enabled: enabled && (isSuggestions || term.length >= 2),
    staleTime: isSuggestions ? 1000 * 60 * 5 : 0,
    refetchOnWindowFocus: false,
  })
}

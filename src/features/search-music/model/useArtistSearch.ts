import { useInfiniteQuery } from '@tanstack/react-query'
import { getSuggestedArtists, searchArtists } from '@/entities/artist'
import { uniqueById } from '@/shared/lib/uniqueById'

const PAGE_SIZE = 10

/** Пустой запрос — популярные исполнители, иначе — поиск по запросу. */
export function useArtistSearch(query: string, enabled = true) {
  const term = query.trim()
  const isSuggestions = term.length === 0

  return useInfiniteQuery({
    queryKey: isSuggestions
      ? ['audius', 'artists', 'suggested', 'infinite']
      : ['audius', 'artists', 'infinite', term],
    initialPageParam: 0,
    queryFn: ({ signal, pageParam }) =>
      isSuggestions
        ? getSuggestedArtists(signal, pageParam)
        : searchArtists(term, signal, pageParam),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === PAGE_SIZE ? allPages.length * PAGE_SIZE : undefined,
    select: (data) => uniqueById(data.pages.flat()),
    enabled: enabled && (isSuggestions || term.length >= 2),
    staleTime: isSuggestions ? 1000 * 60 * 5 : 0,
    refetchOnWindowFocus: false,
  })
}

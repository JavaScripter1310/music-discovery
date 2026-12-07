import { useInfiniteQuery } from '@tanstack/react-query'
import { searchAudiusTracks } from '@/entities/recording'

export function useAudiusTrackSearch(query: string, enabled = true) {
  const term = query.trim()
  return useInfiniteQuery({
    queryKey: ['audius', 'tracks', 'infinite', term],
    initialPageParam: 0,
    queryFn: ({ signal, pageParam }) =>
      searchAudiusTracks(term, signal, pageParam),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === 20 ? allPages.length * 20 : undefined,
    select: (data) => data.pages.flat(),
    enabled: enabled && term.length >= 2,
    refetchOnWindowFocus: false,
  })
}

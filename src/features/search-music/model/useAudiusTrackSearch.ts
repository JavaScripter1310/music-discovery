import { useQuery } from '@tanstack/react-query'
import { searchAudiusTracks } from '@/entities/recording'

export function useAudiusTrackSearch(query: string, enabled = true) {
  const term = query.trim()
  return useQuery({
    queryKey: ['audius', 'tracks', term],
    queryFn: ({ signal }) => searchAudiusTracks(term, signal),
    enabled: enabled && term.length >= 2,
    refetchOnWindowFocus: false,
  })
}

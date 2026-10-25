import { useQuery } from '@tanstack/react-query'
import { searchArtists } from '@/entities/artist'

export function useMusicSearch(query: string, enabled = true) {
  const term = query.trim()
  return useQuery({
    queryKey: ['artists', term],
    queryFn: ({ signal }) => searchArtists(term, signal),
    enabled: enabled && term.length >= 2,
    refetchOnWindowFocus: false,
  })
}

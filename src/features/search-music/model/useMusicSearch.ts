import { useQuery } from '@tanstack/react-query'
import { searchArtists } from '@/entities/artist'

export function useMusicSearch(query: string, enabled = true, offset = 0) {
  const term = query.trim()
  return useQuery({
    queryKey: ['audius', 'artists', term, offset],
    queryFn: ({ signal }) => searchArtists(term, signal, offset),
    enabled: enabled && term.length >= 2,
    refetchOnWindowFocus: false,
  })
}

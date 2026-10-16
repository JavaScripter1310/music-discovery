import { useQuery } from '@tanstack/react-query'
import { searchArtists } from '@/entities/artist'

export function useMusicSearch(query: string) {
  const term = query.trim()
  return useQuery({
    queryKey: ['artists', term],
    queryFn: () => searchArtists(term),
    enabled: term.length >= 2,
    refetchOnWindowFocus: false,
  })
}

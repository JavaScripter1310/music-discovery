import { useQuery } from '@tanstack/react-query'
import { searchAlbums } from '@/entities/album'

export function useAlbumSearch(query: string, enabled = true, offset = 0) {
  const term = query.trim()
  return useQuery({
    queryKey: ['audius', 'albums', term, offset],
    queryFn: ({ signal }) => searchAlbums(term, signal, offset),
    enabled: enabled && term.length >= 2,
    refetchOnWindowFocus: false,
  })
}

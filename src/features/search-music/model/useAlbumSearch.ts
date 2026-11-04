import { useQuery } from '@tanstack/react-query'
import { searchAlbums } from '@/entities/album'
import type { AlbumTypeFilter } from '@/entities/album'

export function useAlbumSearch(
  query: string,
  enabled = true,
  offset = 0,
  albumType: AlbumTypeFilter = 'all',
) {
  const term = query.trim()
  return useQuery({
    queryKey: ['albums', term, offset, albumType],
    queryFn: ({ signal }) => searchAlbums(term, signal, offset, albumType),
    enabled: enabled && term.length >= 2,
    refetchOnWindowFocus: false,
  })
}

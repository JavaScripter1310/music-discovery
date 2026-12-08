import { useInfiniteQuery } from '@tanstack/react-query'
import { getAlbumsByArtist } from '@/entities/album'
import { getArtistTracks } from '@/entities/recording'
import { uniqueById } from '@/shared/lib/uniqueById'

const PAGE_SIZE = 10

// Audius может вернуть неполную порцию, даже если дальше есть записи,
// поэтому смещение считаем по запрошенному количеству, а конец списка —
// по пустой порции.
const getNextOffset = (lastPage: unknown[], allPages: unknown[][]) =>
  lastPage.length > 0 ? allPages.length * PAGE_SIZE : undefined

export function useArtistTracks(artistId: string, enabled: boolean) {
  return useInfiniteQuery({
    queryKey: ['audius', 'artist-tracks', 'infinite', artistId],
    initialPageParam: 0,
    queryFn: ({ signal, pageParam }) =>
      getArtistTracks(artistId, signal, pageParam),
    getNextPageParam: getNextOffset,
    select: (data) => uniqueById(data.pages.flat()),
    enabled,
    refetchOnWindowFocus: false,
  })
}

export function useArtistAlbums(artistId: string, enabled: boolean) {
  return useInfiniteQuery({
    queryKey: ['audius', 'artist-albums', 'infinite', artistId],
    initialPageParam: 0,
    queryFn: ({ signal, pageParam }) =>
      getAlbumsByArtist(artistId, signal, pageParam),
    getNextPageParam: getNextOffset,
    select: (data) => uniqueById(data.pages.flat()),
    enabled,
    refetchOnWindowFocus: false,
  })
}

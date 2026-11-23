import { useQuery } from '@tanstack/react-query'
import { getLastfmAlbum } from './lastfmApi'
import { findLastfmAlbumCover } from '../lib/findLastfmAlbumCover'

export function useAlbumCover(artistName: string, albumTitle: string) {
  const trimmedArtist = artistName.trim()
  const trimmedAlbum = albumTitle.trim()

  return useQuery({
    queryKey: ['album-cover', 'lastfm', trimmedArtist, trimmedAlbum],
    enabled: Boolean(trimmedArtist && trimmedAlbum),
    staleTime: 1000 * 60 * 60 * 24,
    refetchOnWindowFocus: false,
    queryFn: async ({ signal }) => {
      const album = await getLastfmAlbum(trimmedArtist, trimmedAlbum, signal)
      return findLastfmAlbumCover(album, trimmedArtist, trimmedAlbum)
    },
  })
}

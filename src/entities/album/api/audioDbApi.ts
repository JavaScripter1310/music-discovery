import { audioDbApi } from '@/shared/api/audioDb'
import type { AudioDbAlbumSearchResponse } from '../model/audioDbTypes'

export async function searchAudioDbAlbums(
  artistName: string,
  albumTitle: string,
  signal?: AbortSignal,
) {
  const response = await audioDbApi.get<AudioDbAlbumSearchResponse>(
    'searchalbum.php',
    {
      params: {
        s: artistName,
        a: albumTitle,
      },
      signal,
    },
  )
  return response.data.album ?? []
}

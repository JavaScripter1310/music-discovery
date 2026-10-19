import { musicbrainzApi } from '@/shared/api/musicbrainz'
import type { MusicBrainzArtistSearchResponse } from '../model/types'

export async function searchArtists(query: string, signal?: AbortSignal) {
  const response = await musicbrainzApi.get<MusicBrainzArtistSearchResponse>(
    'artist/',
    {
      params: {
        query,
        limit: 10,
      },
      signal,
    },
  )

  return response.data
}

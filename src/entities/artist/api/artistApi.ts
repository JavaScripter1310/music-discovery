import { musicbrainzApi } from '@/shared/api/musicbrainz'
import type { MusicBrainzArtistSearchResponse } from '../model/types'

export async function searchArtists(
  query: string,
  signal?: AbortSignal,
  offset = 0,
) {
  const response = await musicbrainzApi.get<MusicBrainzArtistSearchResponse>(
    'artist/',
    {
      params: {
        query,
        limit: 10,
        offset,
      },
      signal,
    },
  )

  return response.data
}

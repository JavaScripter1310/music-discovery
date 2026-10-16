import { musicbrainzApi } from '@/shared/api/musicbrainz'
import type { MusicBrainzArtistSearchResponse } from '../model/types'

export async function searchArtists(query: string) {
  const response = await musicbrainzApi.get<MusicBrainzArtistSearchResponse>(
    'artist/',
    {
      params: {
        query,
        limit: 10,
      },
    },
  )

  return response.data
}

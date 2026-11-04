import { musicbrainzApi } from '@/shared/api/musicbrainz'
import type {
  MusicBrainzArtistSearchResponse,
  MusicBrainzArtistDetails,
} from '../model/types'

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

export async function getArtistById(
  id: string,
  signal?: AbortSignal,
): Promise<MusicBrainzArtistDetails> {
  const response = await musicbrainzApi.get<MusicBrainzArtistDetails>(
    `artist/${encodeURIComponent(id)}`,
    { signal },
  )
  return response.data
}

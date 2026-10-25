import { musicbrainzApi } from '@/shared/api/musicbrainz'
import type { MusicBrainzReleaseGroupSearchResponse } from '../model/types'

export const searchAlbums = async (
  query: string,
  signal?: AbortSignal,
): Promise<MusicBrainzReleaseGroupSearchResponse> => {
  const response =
    await musicbrainzApi.get<MusicBrainzReleaseGroupSearchResponse>(
      'release-group/',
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

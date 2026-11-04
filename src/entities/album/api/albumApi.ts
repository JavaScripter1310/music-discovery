import { musicbrainzApi } from '@/shared/api/musicbrainz'
import type {
  AlbumTypeFilter,
  MusicBrainzReleaseGroupSearchResponse,
} from '../model/types'

export const searchAlbums = async (
  query: string,
  signal?: AbortSignal,
  offset = 0,
  albumType: AlbumTypeFilter = 'all',
): Promise<MusicBrainzReleaseGroupSearchResponse> => {
  const searchQuery =
    albumType === 'all' ? query : `(${query}) AND primarytype:${albumType}`
  const response =
    await musicbrainzApi.get<MusicBrainzReleaseGroupSearchResponse>(
      'release-group/',
      {
        params: {
          query: searchQuery,
          limit: 10,
          offset,
        },
        signal,
      },
    )
  return response.data
}

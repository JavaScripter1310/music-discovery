import { musicbrainzApi } from '@/shared/api/musicbrainz'
import type { MusicBrainzRecordingSearchResponse } from '../model/types'

export const searchRecordings = async (
  query: string,
  signal?: AbortSignal,
  offset = 0,
): Promise<MusicBrainzRecordingSearchResponse> => {
  const response = await musicbrainzApi.get<MusicBrainzRecordingSearchResponse>(
    'recording/',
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

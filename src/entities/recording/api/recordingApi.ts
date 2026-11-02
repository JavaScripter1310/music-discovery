import { musicbrainzApi } from '@/shared/api/musicbrainz'
import type { MusicBrainzRecordingSearchResponse } from '../model/types'

export const searchRecordings = async (
  query: string,
  signal?: AbortSignal,
): Promise<MusicBrainzRecordingSearchResponse> => {
  const response = await musicbrainzApi.get<MusicBrainzRecordingSearchResponse>(
    'recording/',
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

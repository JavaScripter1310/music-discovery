import { audiusApi } from '@/shared/api/audius'
import type { AudiusTracksResponse, AudiusTrack } from '../model/audiusTypes'

export const searchAudiusTracks = async (
  query: string,
  signal?: AbortSignal,
) => {
  const response = await audiusApi.get<AudiusTracksResponse>('tracks/search', {
    signal,
    params: {
      query: query.trim(),
      limit: 10,
    },
  })

  return response.data.data
}

export const getAudiusStreamUrl = (trackId: string): string => {
  return audiusApi.getUri({
    url: `tracks/${encodeURIComponent(trackId)}/stream`,
  })
}

export const getTrendingAudiusTracks = async (signal?: AbortSignal) => {
  const response = await audiusApi.get<AudiusTracksResponse>(
    'tracks/trending',
    {
      params: { limit: 10 },
      signal,
    },
  )

  return response.data.data
}

export const getAudiusTracksByIds = async (
  trackIds: string[],
  signal?: AbortSignal,
): Promise<AudiusTrack[]> => {
  if (trackIds.length === 0) {
    return []
  }

  const response = await audiusApi.get<AudiusTracksResponse>('tracks', {
    params: { id: trackIds },
    paramsSerializer: { indexes: null },
    signal,
  })

  const tracksById = new Map<string, AudiusTrack>(
    response.data.data.map((track) => [track.id, track]),
  )

  return trackIds
    .map((id) => tracksById.get(id))
    .filter((track): track is AudiusTrack => track !== undefined)
}

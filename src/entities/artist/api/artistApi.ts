import { audiusApi } from '@/shared/api/audius'
import type { AudiusResponse } from '@/shared/api/audiusTypes'
import type { Artist } from '../model/types'

export async function searchArtists(
  query: string,
  signal?: AbortSignal,
  offset = 0,
) {
  const response = await audiusApi.get<AudiusResponse<Artist[]>>(
    'users/search',
    {
      params: { query: query.trim(), limit: 10, offset },
      signal,
    },
  )
  return response.data.data
}

export async function getArtistById(id: string, signal?: AbortSignal) {
  const response = await audiusApi.get<AudiusResponse<Artist | null>>(
    `users/${encodeURIComponent(id)}`,
    { signal },
  )
  const artist = response.data.data
  if (!artist?.id) throw new Error('Исполнитель не найден')
  return artist
}

export async function getSuggestedArtists(signal?: AbortSignal, offset = 0) {
  const response = await audiusApi.get<AudiusResponse<Artist[]>>('users/top', {
    params: { limit: 10, offset },
    signal,
  })
  return response.data.data
}

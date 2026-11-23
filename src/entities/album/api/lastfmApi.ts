import { lastfmApi } from '@/shared/api/lastfm'
import type { LastfmAlbumResponse } from '../model/lastfmTypes'

export async function getLastfmAlbum(
  artistName: string,
  albumTitle: string,
  signal?: AbortSignal,
) {
  const response = await lastfmApi.get<LastfmAlbumResponse>('/', {
    signal,
    params: {
      method: 'album.getinfo',
      artist: artistName,
      album: albumTitle,
      autocorrect: '1',
    },
  })

  if (response.data.error !== undefined) {
    throw new Error(response.data.message || 'Ошибка Last.fm')
  }

  return response.data.album ?? null
}

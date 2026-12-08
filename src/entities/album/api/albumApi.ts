import { audiusApi } from '@/shared/api/audius'
import type { AudiusResponse } from '@/shared/api/audiusTypes'
import type { Album } from '../model/types'

export async function searchAlbums(
  query: string,
  signal?: AbortSignal,
  offset = 0,
) {
  const response = await audiusApi.get<AudiusResponse<{ albums: Album[] }>>(
    'search/full',
    {
      params: { query: query.trim(), limit: 10, offset },
      signal,
    },
  )
  return response.data.data.albums.filter((album) => album.is_album)
}

export async function getAlbumsByArtist(
  id: string,
  signal?: AbortSignal,
  offset = 0,
) {
  const response = await audiusApi.get<AudiusResponse<Album[]>>(
    `users/${encodeURIComponent(id)}/albums`,
    { params: { limit: 10, offset }, signal },
  )
  return response.data.data.filter((album) => album.is_album)
}

export async function getAlbumById(id: string, signal?: AbortSignal) {
  const response = await audiusApi.get<AudiusResponse<Album[]>>(
    `playlists/${encodeURIComponent(id)}`,
    { signal },
  )
  const album = response.data.data[0]
  if (!album || !album.is_album) throw new Error('Альбом не найден')
  return album
}

export async function getTrendingAlbums(signal?: AbortSignal, offset = 0) {
  const response = await audiusApi.get<AudiusResponse<Album[]>>(
    'playlists/trending',
    { params: { type: 'album', limit: 10, offset }, signal },
  )
  return response.data.data.filter((album) => album.is_album)
}

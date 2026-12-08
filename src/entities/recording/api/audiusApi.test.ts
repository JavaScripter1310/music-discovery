import { beforeEach, describe, it, expect, vi } from 'vitest'
import { audiusApi } from '@/shared/api/audius'
import {
  searchAudiusTracks,
  getAlbumTracks,
  getArtistTracks,
  getTrendingAudiusTracks,
} from './audiusApi'
import type { AudiusTrack } from '../model/audiusTypes'

vi.mock('@/shared/api/audius', () => ({
  audiusApi: {
    get: vi.fn(),
  },
}))

const firstTrack: AudiusTrack = {
  id: 'track-1',
  title: 'First Test Track',
  duration: 180,
  is_streamable: true,
  artwork: null,
  is_stream_gated: false,
  user: {
    id: 'user-1',
    name: 'Artist One',
    handle: 'artistone',
  },
}

beforeEach(() => {
  vi.mocked(audiusApi.get).mockReset()
})

describe('searchAudiusTracks', () => {
  it('возвращает треки, обрезает пробелы в запросе и передаёт сигнал отмены', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({
      data: {
        data: [firstTrack],
      },
    })

    const controller = new AbortController()
    const result = await searchAudiusTracks('  Test  ', controller.signal)

    expect(result).toEqual([firstTrack])
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith('tracks/search', {
      signal: controller.signal,
      params: {
        query: 'Test',
        limit: 20,
        offset: 0,
      },
    })
  })

  it('пробрасывает ошибку запроса без изменений', async () => {
    const error = new Error('Сервис недоступен')

    vi.mocked(audiusApi.get).mockRejectedValueOnce(error)

    await expect(searchAudiusTracks('Test')).rejects.toBe(error)
  })
})

describe('треки каталога Audius', () => {
  it('получает трек-лист альбома в порядке ответа API', async () => {
    const tracks = [firstTrack, { ...firstTrack, id: 'track-2' }]
    vi.mocked(audiusApi.get).mockResolvedValueOnce({ data: { data: tracks } })
    const controller = new AbortController()
    expect(await getAlbumTracks('album', controller.signal)).toEqual(tracks)
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith(
      'playlists/album/tracks',
      {
        signal: controller.signal,
      },
    )
  })

  it('запрашивает популярные треки с заданной порцией и смещением', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({
      data: { data: [firstTrack] },
    })
    expect(await getTrendingAudiusTracks(undefined, 20, 20)).toEqual([
      firstTrack,
    ])
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith('tracks/trending', {
      params: { limit: 20, offset: 20 },
      signal: undefined,
    })
  })

  it('получает следующую страницу треков исполнителя', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({
      data: { data: [firstTrack] },
    })
    expect(await getArtistTracks('artist', undefined, 10)).toEqual([firstTrack])
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith(
      'users/artist/tracks',
      {
        params: { limit: 10, offset: 10 },
        signal: undefined,
      },
    )
  })
})

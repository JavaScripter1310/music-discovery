import { beforeEach, describe, expect, it, vi } from 'vitest'
import { audiusApi } from '@/shared/api/audius'
import {
  getAlbumById,
  getAlbumsByArtist,
  getTrendingAlbums,
  searchAlbums,
} from './albumApi'
import type { Album } from '../model/types'

vi.mock('@/shared/api/audius', () => ({ audiusApi: { get: vi.fn() } }))

const album: Album = {
  id: 'test-album',
  playlist_name: 'Test album',
  is_album: true,
  artwork: null,
  track_count: 2,
  user: { id: 'test-artist', name: 'Test artist', handle: 'test' },
}

beforeEach(() => {
  vi.mocked(audiusApi.get).mockReset()
})

describe('каталог альбомов Audius', () => {
  it('использует раздел albums общего поиска и передаёт пагинацию', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({
      data: { data: { albums: [album] } },
    })
    const controller = new AbortController()
    expect(await searchAlbums('  Test  ', controller.signal, 10)).toEqual([
      album,
    ])
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith('search/full', {
      params: { query: 'Test', limit: 10, offset: 10 },
      signal: controller.signal,
    })
  })

  it('не выдаёт обычный плейлист за альбом', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({
      data: {
        data: {
          albums: [album, { ...album, id: 'playlist', is_album: false }],
        },
      },
    })
    expect(await searchAlbums('Test')).toEqual([album])
  })

  it('возвращает пустой список при отсутствии результатов', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({
      data: { data: { albums: [] } },
    })
    expect(await searchAlbums('Missing')).toEqual([])
  })

  it('получает альбомы выбранного профиля с пагинацией', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({ data: { data: [album] } })
    expect(await getAlbumsByArtist('test-artist', undefined, 10)).toEqual([
      album,
    ])
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith(
      'users/test-artist/albums',
      {
        params: { limit: 10, offset: 10 },
        signal: undefined,
      },
    )
  })

  it('получает сведения об альбоме по его ID', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({ data: { data: [album] } })
    expect(await getAlbumById('test-album')).toEqual(album)
  })

  it('отклоняет обычный плейлист на странице альбома', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({
      data: { data: [{ ...album, is_album: false }] },
    })
    await expect(getAlbumById('playlist')).rejects.toThrow('Альбом не найден')
  })

  it('обрабатывает отсутствующий альбом', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({ data: { data: [] } })
    await expect(getAlbumById('missing')).rejects.toThrow('Альбом не найден')
  })

  it('запрашивает популярные альбомы и отсекает плейлисты', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({
      data: { data: [album, { ...album, id: 'playlist', is_album: false }] },
    })
    const controller = new AbortController()
    expect(await getTrendingAlbums(controller.signal, 20)).toEqual([album])
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith(
      'playlists/trending',
      {
        params: { type: 'album', limit: 10, offset: 20 },
        signal: controller.signal,
      },
    )
  })

  it('сохраняет ошибку API для интерфейса повтора', async () => {
    const error = new Error('Audius недоступен')
    vi.mocked(audiusApi.get).mockRejectedValueOnce(error)
    await expect(searchAlbums('Test')).rejects.toBe(error)
  })
})

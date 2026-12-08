import { beforeEach, describe, expect, it, vi } from 'vitest'
import { audiusApi } from '@/shared/api/audius'
import { getArtistById, getSuggestedArtists, searchArtists } from './artistApi'

vi.mock('@/shared/api/audius', () => ({ audiusApi: { get: vi.fn() } }))
beforeEach(() => {
  vi.mocked(audiusApi.get).mockReset()
})

describe('профили Audius', () => {
  const artist = {
    id: 'artist',
    name: 'Test artist',
    handle: 'test',
    profile_picture: null,
  }

  it('ищет профили с обрезкой запроса, пагинацией и отменой', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({ data: { data: [artist] } })
    const controller = new AbortController()
    expect(await searchArtists('  Test  ', controller.signal, 10)).toEqual([
      artist,
    ])
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith('users/search', {
      params: { query: 'Test', limit: 10, offset: 10 },
      signal: controller.signal,
    })
  })

  it('возвращает один профиль из объекта ответа, а не из массива', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({ data: { data: artist } })
    const controller = new AbortController()
    expect(await getArtistById('artist', controller.signal)).toEqual(artist)
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith('users/artist', {
      signal: controller.signal,
    })
  })

  it('запрашивает популярных исполнителей со смещением', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({ data: { data: [artist] } })
    expect(await getSuggestedArtists(undefined, 10)).toEqual([artist])
    expect(audiusApi.get).toHaveBeenCalledExactlyOnceWith('users/top', {
      params: { limit: 10, offset: 10 },
      signal: undefined,
    })
  })

  it('обрабатывает отсутствующий профиль', async () => {
    vi.mocked(audiusApi.get).mockResolvedValueOnce({ data: { data: null } })
    await expect(getArtistById('missing')).rejects.toThrow(
      'Исполнитель не найден',
    )
  })
})

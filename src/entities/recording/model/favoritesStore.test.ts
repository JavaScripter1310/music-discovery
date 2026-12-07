import {
  beforeAll,
  beforeEach,
  afterAll,
  describe,
  it,
  expect,
  vi,
} from 'vitest'
import type { AudiusTrack } from './audiusTypes'

const storage = new Map<string, string>()

let useFavoritesStore: typeof import('./favoritesStore').useFavoritesStore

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

const secondTrack: AudiusTrack = {
  id: 'track-2',
  title: 'Second Test Track',
  duration: 210,
  is_streamable: true,
  artwork: null,
  is_stream_gated: false,
  user: {
    id: 'user-2',
    name: 'Artist Two',
    handle: 'artisttwo',
  },
}

beforeAll(async () => {
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => {
      storage.set(key, value)
    },
    removeItem: (key: string) => {
      storage.delete(key)
    },
  })

  vi.stubGlobal('window', {
    localStorage: globalThis.localStorage,
  })

  useFavoritesStore = (await import('./favoritesStore')).useFavoritesStore
})

beforeEach(() => {
  storage.clear()
  useFavoritesStore.setState({ tracks: [] })
})

afterAll(() => {
  vi.unstubAllGlobals()
})

describe('useFavoritesStore', () => {
  it('избранное изначально пустое', () => {
    expect(useFavoritesStore.getState().tracks).toEqual([])
  })

  it('добавляет трек в избранное', () => {
    useFavoritesStore.getState().toggleFavorite(firstTrack)

    expect(useFavoritesStore.getState().tracks).toEqual([firstTrack])
  })

  it('удаляет трек при повторном нажатии', () => {
    useFavoritesStore.getState().toggleFavorite(firstTrack)
    useFavoritesStore.getState().toggleFavorite(firstTrack)

    expect(useFavoritesStore.getState().tracks).toEqual([])
  })

  it('сохраняет остальные треки при удалении одного из них', () => {
    useFavoritesStore.getState().toggleFavorite(firstTrack)
    useFavoritesStore.getState().toggleFavorite(secondTrack)
    useFavoritesStore.getState().toggleFavorite(firstTrack)

    expect(useFavoritesStore.getState().tracks).toEqual([secondTrack])
  })
})

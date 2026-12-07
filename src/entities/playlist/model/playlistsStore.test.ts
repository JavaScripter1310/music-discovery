import {
  beforeAll,
  beforeEach,
  afterAll,
  describe,
  it,
  expect,
  vi,
} from 'vitest'

const storage = new Map<string, string>()

let usePlaylistsStore: typeof import('./playlistsStore').usePlaylistsStore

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

  usePlaylistsStore = (await import('./playlistsStore')).usePlaylistsStore
})

beforeEach(() => {
  storage.clear()
  usePlaylistsStore.setState({ playlists: [] })
})

afterAll(() => {
  vi.unstubAllGlobals()
})

describe('usePlaylistsStore', () => {
  it('создаёт плейлист с названием, id и пустым списком треков', () => {
    usePlaylistsStore.getState().createPlaylist('Для прогулки')

    const playlists = usePlaylistsStore.getState().playlists

    expect(playlists).toHaveLength(1)
    expect(playlists[0]).toMatchObject({
      name: 'Для прогулки',
      trackIds: [],
    })
    expect(playlists[0]?.id).toEqual(expect.any(String))
    expect(playlists[0]?.id).not.toBe('')
  })

  it('обрезает пробелы по краям названия', () => {
    usePlaylistsStore.getState().createPlaylist('  Любимое  ')

    const playlists = usePlaylistsStore.getState().playlists

    expect(playlists).toHaveLength(1)
    expect(playlists[0]?.name).toBe('Любимое')
  })

  it('не создаёт плейлист с пустым названием', () => {
    usePlaylistsStore.getState().createPlaylist('   ')

    const playlists = usePlaylistsStore.getState().playlists

    expect(playlists).toEqual([])
  })
})

describe('треки в плейлисте', () => {
  it('добавляет трек в плейлист', () => {
    usePlaylistsStore.getState().createPlaylist('Для прогулки')
    const playlistId = usePlaylistsStore.getState().playlists[0]!.id

    usePlaylistsStore.getState().addTrackToPlaylist(playlistId, 'track-1')

    expect(usePlaylistsStore.getState().playlists[0]?.trackIds).toEqual([
      'track-1',
    ])
  })

  it('не добавляет один и тот же трек дважды', () => {
    usePlaylistsStore.getState().createPlaylist('Для прогулки')
    const playlistId = usePlaylistsStore.getState().playlists[0]!.id

    usePlaylistsStore.getState().addTrackToPlaylist(playlistId, 'track-1')
    usePlaylistsStore.getState().addTrackToPlaylist(playlistId, 'track-1')

    expect(usePlaylistsStore.getState().playlists[0]?.trackIds).toEqual([
      'track-1',
    ])
  })

  it('удаляет трек из плейлиста', () => {
    usePlaylistsStore.getState().createPlaylist('Для прогулки')
    const playlistId = usePlaylistsStore.getState().playlists[0]!.id

    usePlaylistsStore.getState().addTrackToPlaylist(playlistId, 'track-1')
    usePlaylistsStore.getState().addTrackToPlaylist(playlistId, 'track-2')
    usePlaylistsStore.getState().removeTrackFromPlaylist(playlistId, 'track-1')

    expect(usePlaylistsStore.getState().playlists[0]?.trackIds).toEqual([
      'track-2',
    ])
  })
})

describe('изоляция плейлистов', () => {
  it('удаление трека из одного плейлиста не затрагивает другой', () => {
    usePlaylistsStore.getState().createPlaylist('Первый')
    const firstId = usePlaylistsStore.getState().playlists[0]!.id

    usePlaylistsStore.getState().createPlaylist('Второй')
    const secondId = usePlaylistsStore.getState().playlists[0]!.id

    usePlaylistsStore.getState().addTrackToPlaylist(firstId, 'track-1')
    usePlaylistsStore.getState().addTrackToPlaylist(secondId, 'track-2')
    usePlaylistsStore.getState().removeTrackFromPlaylist(firstId, 'track-1')

    const playlists = usePlaylistsStore.getState().playlists

    expect(playlists.find((p) => p.id === firstId)?.trackIds).toEqual([])
    expect(playlists.find((p) => p.id === secondId)?.trackIds).toEqual([
      'track-2',
    ])
  })

  it('удаление плейлиста оставляет второй вместе с его треками', () => {
    usePlaylistsStore.getState().createPlaylist('Первый')
    const firstId = usePlaylistsStore.getState().playlists[0]!.id

    usePlaylistsStore.getState().createPlaylist('Второй')
    const secondId = usePlaylistsStore.getState().playlists[0]!.id

    usePlaylistsStore.getState().addTrackToPlaylist(firstId, 'track-1')
    usePlaylistsStore.getState().addTrackToPlaylist(secondId, 'track-2')

    usePlaylistsStore.getState().deletePlaylist(firstId)

    const playlists = usePlaylistsStore.getState().playlists

    expect(playlists).toHaveLength(1)
    expect(playlists[0]).toMatchObject({
      id: secondId,
      name: 'Второй',
      trackIds: ['track-2'],
    })
  })
})

import { beforeEach, describe, it, expect } from 'vitest'
import { usePlayerStore } from './playerStore'
import type { AudiusTrack } from './audiusTypes'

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

beforeEach(() => {
  usePlayerStore.setState(usePlayerStore.getInitialState())
})

describe('usePlayerStore: очередь', () => {
  it('сохраняет треки очереди в исходном порядке', () => {
    usePlayerStore.getState().setQueue([firstTrack, secondTrack])

    expect(usePlayerStore.getState().queue).toEqual([firstTrack, secondTrack])
  })

  it('nextTrack выбирает следующий трек', () => {
    usePlayerStore.getState().setQueue([firstTrack, secondTrack])
    usePlayerStore.getState().setTrack(firstTrack)

    usePlayerStore.getState().nextTrack()

    expect(usePlayerStore.getState().currentTrack).toEqual(secondTrack)
  })

  it('previousTrack выбирает предыдущий трек', () => {
    usePlayerStore.getState().setQueue([firstTrack, secondTrack])
    usePlayerStore.getState().setTrack(secondTrack)

    usePlayerStore.getState().previousTrack()

    expect(usePlayerStore.getState().currentTrack).toEqual(firstTrack)
  })

  it('на последнем треке nextTrack оставляет его выбранным', () => {
    usePlayerStore.getState().setQueue([firstTrack, secondTrack])
    usePlayerStore.getState().setTrack(secondTrack)

    usePlayerStore.getState().nextTrack()

    expect(usePlayerStore.getState().currentTrack).toEqual(secondTrack)
  })
})

describe('usePlayerStore: граничные случаи', () => {
  it('на первом треке previousTrack оставляет его выбранным', () => {
    usePlayerStore.getState().setQueue([firstTrack, secondTrack])
    usePlayerStore.getState().setTrack(firstTrack)

    usePlayerStore.getState().previousTrack()

    expect(usePlayerStore.getState().currentTrack).toEqual(firstTrack)
  })

  it('при пустой очереди nextTrack и previousTrack ничего не выбирают', () => {
    usePlayerStore.getState().nextTrack()
    usePlayerStore.getState().previousTrack()

    expect(usePlayerStore.getState().currentTrack).toBeNull()
  })

  it('при пустой очереди nextTrack с autoplay не отправляет команду', () => {
    usePlayerStore.getState().nextTrack({ autoplay: true })

    expect(usePlayerStore.getState().playbackRequestId).toBe(0)
  })

  it('не оставляет в очереди недоступные треки', () => {
    const unavailableTrack: AudiusTrack = {
      ...secondTrack,
      id: 'unavailable',
      is_streamable: false,
    }
    const gatedTrack: AudiusTrack = {
      ...secondTrack,
      id: 'gated',
      is_stream_gated: true,
    }

    usePlayerStore
      .getState()
      .setQueue([firstTrack, unavailableTrack, gatedTrack])

    expect(usePlayerStore.getState().queue).toEqual([firstTrack])
  })
})

describe('usePlayerStore: запуск при переключении', () => {
  it('nextTrack во время воспроизведения запускает следующий трек', () => {
    usePlayerStore.getState().setQueue([firstTrack, secondTrack])
    usePlayerStore.getState().setTrack(firstTrack)
    usePlayerStore.getState().setIsPlaying(true)

    usePlayerStore.getState().nextTrack()

    const state = usePlayerStore.getState()
    expect(state.currentTrack).toEqual(secondTrack)
    expect(state.playbackCommand).toBe('play')
    expect(state.playbackRequestId).toBe(1)
  })

  it('nextTrack на паузе меняет трек без команды запуска', () => {
    usePlayerStore.getState().setQueue([firstTrack, secondTrack])
    usePlayerStore.getState().setTrack(firstTrack)

    usePlayerStore.getState().nextTrack()

    const state = usePlayerStore.getState()
    expect(state.currentTrack).toEqual(secondTrack)
    expect(state.playbackRequestId).toBe(0)
  })

  it('nextTrack с autoplay запускает трек, даже если плеер на паузе', () => {
    usePlayerStore.getState().setQueue([firstTrack, secondTrack])
    usePlayerStore.getState().setTrack(firstTrack)

    usePlayerStore.getState().nextTrack({ autoplay: true })

    const state = usePlayerStore.getState()
    expect(state.currentTrack).toEqual(secondTrack)
    expect(state.playbackCommand).toBe('play')
    expect(state.playbackRequestId).toBe(1)
  })

  it('previousTrack сохраняет воспроизведение и учитывает autoplay', () => {
    usePlayerStore.getState().setQueue([firstTrack, secondTrack])
    usePlayerStore.getState().setTrack(secondTrack)
    usePlayerStore.getState().setIsPlaying(true)

    usePlayerStore.getState().previousTrack()
    expect(usePlayerStore.getState().currentTrack).toEqual(firstTrack)
    expect(usePlayerStore.getState().playbackRequestId).toBe(1)

    usePlayerStore.getState().setIsPlaying(false)
    usePlayerStore.getState().nextTrack()
    usePlayerStore.getState().previousTrack({ autoplay: true })
    expect(usePlayerStore.getState().currentTrack).toEqual(firstTrack)
    expect(usePlayerStore.getState().playbackRequestId).toBe(2)
  })
})

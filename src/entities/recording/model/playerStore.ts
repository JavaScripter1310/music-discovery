import { create } from 'zustand'
import type { AudiusTrack } from './audiusTypes'

type PlayerState = {
  currentTrack: AudiusTrack | null
  setTrack: (track: AudiusTrack) => void
  queue: AudiusTrack[]
  setQueue: (tracks: AudiusTrack[]) => void
  nextTrack: (options?: SwitchOptions) => void
  previousTrack: (options?: SwitchOptions) => void
  playbackRequestId: number
  playTrack: (track: AudiusTrack) => void
  isPlaying: boolean
  setIsPlaying: (value: boolean) => void
  playbackCommand: 'play' | 'pause'
  pauseTrack: () => void
}

type SwitchOptions = {
  /** Запустить трек даже на паузе, например после окончания предыдущего. */
  autoplay?: boolean
}

// Переход к соседнему треку очереди. Без autoplay сохраняет текущее
// состояние: играло — продолжает играть, стояло на паузе — остаётся на паузе.
const switchTrack = (
  state: PlayerState,
  step: 1 | -1,
  options?: SwitchOptions,
): Partial<PlayerState> => {
  const index = state.queue.findIndex(
    (track) => track.id === state.currentTrack?.id,
  )
  if (index === -1) return {}

  const target = state.queue[index + step]
  if (!target) return {}

  const shouldPlay = options?.autoplay ?? state.isPlaying
  if (!shouldPlay) return { currentTrack: target }

  return {
    currentTrack: target,
    playbackCommand: 'play',
    playbackRequestId: state.playbackRequestId + 1,
  }
}

export const usePlayerStore = create<PlayerState>((set) => ({
  currentTrack: null,
  setTrack: (track) => set({ currentTrack: track }),
  playbackRequestId: 0,
  isPlaying: false,
  setIsPlaying: (value) => set({ isPlaying: value }),
  playbackCommand: 'play',
  playTrack: (track) =>
    set((state) => ({
      currentTrack: track,
      playbackCommand: 'play',
      playbackRequestId: state.playbackRequestId + 1,
    })),
  pauseTrack: () =>
    set((state) => ({
      playbackCommand: 'pause',
      playbackRequestId: state.playbackRequestId + 1,
    })),
  queue: [],
  setQueue: (tracks) =>
    set({
      queue: tracks.filter(
        (track) => track.is_streamable && !track.is_stream_gated,
      ),
    }),
  nextTrack: (options) => set((state) => switchTrack(state, 1, options)),
  previousTrack: (options) => set((state) => switchTrack(state, -1, options)),
}))

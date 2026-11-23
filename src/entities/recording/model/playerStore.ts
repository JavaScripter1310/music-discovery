import { create } from 'zustand'
import type { AudiusTrack } from './audiusTypes'

type PlayerState = {
  currentTrack: AudiusTrack | null
  setTrack: (track: AudiusTrack) => void
  queue: AudiusTrack[]
  setQueue: (tracks: AudiusTrack[]) => void
  nextTrack: () => void
  previousTrack: () => void
  playbackRequestId: number
  playTrack: (track: AudiusTrack) => void
  isPlaying: boolean
  setIsPlaying: (value: boolean) => void
  playbackCommand: 'play' | 'pause'
  pauseTrack: () => void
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
  nextTrack: () =>
    set((state) => {
      const index = state.queue.findIndex(
        (track) => track.id === state.currentTrack?.id,
      )

      if (index === -1) {
        return state
      }

      const next = state.queue[index + 1]

      if (!next) {
        return state
      }

      return { currentTrack: next }
    }),

  previousTrack: () =>
    set((state) => {
      const index = state.queue.findIndex(
        (track) => track.id === state.currentTrack?.id,
      )

      if (index <= 0) {
        return state
      }

      const previous = state.queue[index - 1]

      if (!previous) {
        return state
      }

      return { currentTrack: previous }
    }),
}))

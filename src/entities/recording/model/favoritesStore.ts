import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AudiusTrack } from './audiusTypes'

type FavoritesState = {
  tracks: AudiusTrack[]
  toggleFavorite: (track: AudiusTrack) => void
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      tracks: [],

      toggleFavorite: (track) =>
        set((state) => {
          const isAlreadyFavorite = state.tracks.some(
            (item) => item.id === track.id,
          )

          if (isAlreadyFavorite) {
            return {
              tracks: state.tracks.filter((item) => item.id !== track.id),
            }
          }

          return {
            tracks: [track, ...state.tracks],
          }
        }),
    }),

    {
      name: 'music-discovery-favorites',
      partialize: (state) => ({ tracks: state.tracks }),
    },
  ),
)

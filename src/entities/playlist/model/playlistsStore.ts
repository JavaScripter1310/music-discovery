import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Playlist } from './types'

type PlaylistsState = {
  playlists: Playlist[]
  createPlaylist: (name: string) => void
  deletePlaylist: (id: string) => void
  addTrackToPlaylist: (playlistId: string, trackId: string) => void
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => void
}

export const usePlaylistsStore = create<PlaylistsState>()(
  persist(
    (set) => ({
      playlists: [],

      createPlaylist: (name) => {
        const trimmedName = name.trim()

        if (!trimmedName || trimmedName.length > 60) {
          return
        }

        const newPlaylist: Playlist = {
          id: crypto.randomUUID(),
          name: trimmedName,
          trackIds: [],
        }

        set((state) => ({
          playlists: [newPlaylist, ...state.playlists],
        }))
      },

      deletePlaylist: (id) =>
        set((state) => ({
          playlists: state.playlists.filter((playlist) => playlist.id !== id),
        })),

      addTrackToPlaylist: (playlistId, trackId) =>
        set((state) => {
          const playlist = state.playlists.find(
            (item) => item.id === playlistId,
          )

          if (!playlist || playlist.trackIds.includes(trackId)) {
            return state
          }

          return {
            playlists: state.playlists.map((item) =>
              item.id === playlistId
                ? { ...item, trackIds: [...item.trackIds, trackId] }
                : item,
            ),
          }
        }),

      removeTrackFromPlaylist: (playlistId, trackId) =>
        set((state) => ({
          playlists: state.playlists.map((item) =>
            item.id === playlistId
              ? {
                  ...item,
                  trackIds: item.trackIds.filter((id) => id !== trackId),
                }
              : item,
          ),
        })),
    }),

    {
      name: 'music-discovery-playlists',
      partialize: (state) => ({ playlists: state.playlists }),
    },
  ),
)

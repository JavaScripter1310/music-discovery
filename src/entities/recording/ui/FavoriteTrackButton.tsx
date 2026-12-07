import { Heart } from 'lucide-react'
import { useFavoritesStore } from '../model/favoritesStore'
import type { AudiusTrack } from '../model/audiusTypes'

export function FavoriteTrackButton({ track }: { track: AudiusTrack }) {
  const isFavorite = useFavoritesStore((state) =>
    state.tracks.some((item) => item.id === track.id),
  )
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(track)}
      aria-pressed={isFavorite}
      aria-label={`${isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}: ${track.title}`}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-secondary transition-colors hover:bg-hover hover:text-accent aria-pressed:text-accent motion-reduce:transition-none"
    >
      <Heart
        size={20}
        fill={isFavorite ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
    </button>
  )
}

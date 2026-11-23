import type { LastfmAlbum } from '../model/lastfmTypes'

const IMAGE_SIZES = ['mega', 'extralarge', 'large', 'medium', 'small'] as const

export function findLastfmAlbumCover(
  album: LastfmAlbum | null,
  artistName: string,
  albumTitle: string,
): string | null {
  if (!album) {
    return null
  }

  const normalizedArtist = artistName.trim().toLowerCase()
  const normalizedAlbum = albumTitle.trim().toLowerCase()

  if (
    album.artist.trim().toLowerCase() !== normalizedArtist ||
    album.name.trim().toLowerCase() !== normalizedAlbum
  ) {
    return null
  }

  for (const size of IMAGE_SIZES) {
    const match = album.image?.find(
      (image) => image.size === size && image['#text'].trim().length > 0,
    )

    if (match) {
      return match['#text'].trim()
    }
  }

  return null
}

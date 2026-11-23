import type { AudioDbAlbum } from '../model/audioDbTypes'

export function findAlbumCover(
  albums: AudioDbAlbum[],
  artistName: string,
  albumTitle: string,
): string | null {
  const normalizedArtist = artistName.trim().toLowerCase()
  const normalizedAlbum = albumTitle.trim().toLowerCase()

  const match = albums.find(
    (album) =>
      album.strArtist?.trim().toLowerCase() === normalizedArtist &&
      album.strAlbum?.trim().toLowerCase() === normalizedAlbum,
  )

  return match?.strAlbumThumb?.trim() || null
}

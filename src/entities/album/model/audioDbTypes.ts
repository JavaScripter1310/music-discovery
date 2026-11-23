export type AudioDbAlbum = {
  strAlbum: string
  strArtist: string
  strAlbumThumb?: string | null
}

export type AudioDbAlbumSearchResponse = {
  album: AudioDbAlbum[] | null
}

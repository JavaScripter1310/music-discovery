export type LastfmImage = {
  size: string
  '#text': string
}

export type LastfmAlbum = {
  name: string
  artist: string
  url: string
  image?: LastfmImage[]
}

export type LastfmAlbumResponse = {
  album?: LastfmAlbum
  error?: number
  message?: string
}

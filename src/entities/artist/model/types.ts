export type MusicBrainzArtist = {
  id: string
  name: string
  type?: string
  country?: string
}

export type MusicBrainzArtistSearchResponse = {
  artists: MusicBrainzArtist[]
  count: number
  offset: number
}

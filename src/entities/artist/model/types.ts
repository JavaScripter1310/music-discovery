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

export type MusicBrainzLifeSpan = {
  begin?: string | null
  end?: string | null
  ended?: boolean | null
}

export type MusicBrainzArtistDetails = MusicBrainzArtist & {
  'life-span'?: MusicBrainzLifeSpan
}

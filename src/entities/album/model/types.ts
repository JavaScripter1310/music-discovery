export type MusicBrainzReleaseGroup = {
  id: string
  title: string
  'primary-type'?: string
  'first-release-date'?: string
  'artist-credit'?: MusicBrainzArtistCredit[]
}

export type MusicBrainzReleaseGroupSearchResponse = {
  'release-groups': MusicBrainzReleaseGroup[]
  count: number
  offset: number
}

export type MusicBrainzArtistCredit = {
  name: string
  artist: {
    id: string
    name: string
  }
  joinphrase?: string
}

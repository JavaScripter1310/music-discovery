import type { MusicBrainzArtistCredit } from '@/shared/api/musicbrainzTypes'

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

export type AlbumTypeFilter = 'all' | 'album' | 'ep' | 'single'

export type MusicBrainzReleaseGroupBrowseResponse = {
  'release-groups': MusicBrainzReleaseGroup[]
  'release-group-count': number
  'release-group-offset': number
}

export type MusicBrainzRelease = {
  id: string
  title: string
  date?: string
  country?: string
  status?: string | null
  disambiguation?: string
}

export type MusicBrainzReleaseBrowseResponse = {
  releases: MusicBrainzRelease[]
  'release-count': number
  'release-offset': number
}

export type MusicBrainzReleaseTrack = {
  id: string
  title: string
  position: number
  number: string
  length?: number | null
}

export type MusicBrainzMedium = {
  position: number
  format?: string | null
  title?: string
  'track-count': number
  tracks?: MusicBrainzReleaseTrack[]
}

export type MusicBrainzReleaseDetails = MusicBrainzRelease & {
  media?: MusicBrainzMedium[]
}

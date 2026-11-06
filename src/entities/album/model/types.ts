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

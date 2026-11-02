import type { MusicBrainzArtistCredit } from '@/shared/api/musicbrainzTypes'

export type MusicBrainzRecording = {
  id: string
  title: string
  length?: number
  'artist-credit'?: MusicBrainzArtistCredit[]
}

export type MusicBrainzRecordingSearchResponse = {
  recordings: MusicBrainzRecording[]
  count: number
  offset: number
}

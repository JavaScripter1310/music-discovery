export type AudiusArtwork = {
  '150x150'?: string
  '480x480'?: string
  '1000x1000'?: string
}

export type AudiusUser = {
  id: string
  name: string
  handle: string
}

export type AudiusTrack = {
  id: string
  title: string
  duration: number
  user: AudiusUser
  artwork: AudiusArtwork | null
  is_streamable: boolean
  is_stream_gated: boolean
}

export type AudiusTracksResponse = {
  data: AudiusTrack[]
}

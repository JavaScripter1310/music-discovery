import type { AudiusImage } from '@/shared/api/audiusTypes'

export type Album = {
  id: string
  playlist_name: string
  is_album: boolean
  artwork?: AudiusImage | null
  description?: string | null
  release_date?: string | null
  track_count: number
  user: { id: string; name: string; handle: string }
}

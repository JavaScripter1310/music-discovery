import type { AudiusImage } from '@/shared/api/audiusTypes'

export type Artist = {
  id: string
  name: string
  handle: string
  bio?: string | null
  location?: string | null
  profile_picture?: AudiusImage | null
  follower_count?: number
  track_count?: number
  album_count?: number
  is_verified?: boolean
}

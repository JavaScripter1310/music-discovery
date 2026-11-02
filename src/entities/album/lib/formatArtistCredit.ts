import type { MusicBrainzArtistCredit } from '@/shared/api/musicbrainzTypes'

export function formatArtistCredit(
  credits?: MusicBrainzArtistCredit[],
): string {
  if (!credits || credits.length === 0) {
    return 'Исполнитель не указан'
  }
  return credits
    .map((credit) => credit.name + (credit.joinphrase ?? ''))
    .join('')
}

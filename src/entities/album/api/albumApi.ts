import { musicbrainzApi } from '@/shared/api/musicbrainz'
import type {
  AlbumTypeFilter,
  MusicBrainzReleaseGroupSearchResponse,
} from '../model/types'
import type { MusicBrainzReleaseGroupBrowseResponse } from '../model/types'
import type {
  MusicBrainzReleaseGroup,
  MusicBrainzReleaseBrowseResponse,
  MusicBrainzReleaseDetails,
} from '../model/types'

export const searchAlbums = async (
  query: string,
  signal?: AbortSignal,
  offset = 0,
  albumType: AlbumTypeFilter = 'all',
): Promise<MusicBrainzReleaseGroupSearchResponse> => {
  const searchQuery =
    albumType === 'all' ? query : `(${query}) AND primarytype:${albumType}`
  const response =
    await musicbrainzApi.get<MusicBrainzReleaseGroupSearchResponse>(
      'release-group/',
      {
        params: {
          query: searchQuery,
          limit: 10,
          offset,
        },
        signal,
      },
    )
  return response.data
}

export const getReleaseGroupsByArtist = async (
  artistId: string,
  signal?: AbortSignal,
  offset = 0,
): Promise<MusicBrainzReleaseGroupBrowseResponse> => {
  const response =
    await musicbrainzApi.get<MusicBrainzReleaseGroupBrowseResponse>(
      `release-group/`,
      {
        params: {
          artist: artistId,
          inc: 'artist-credits',
          limit: 10,
          offset,
        },
        signal,
      },
    )
  return response.data
}

export const getReleaseGroupById = async (
  id: string,
  signal?: AbortSignal,
): Promise<MusicBrainzReleaseGroup> => {
  const response = await musicbrainzApi.get<MusicBrainzReleaseGroup>(
    `release-group/${encodeURIComponent(id)}`,
    {
      params: { inc: 'artist-credits' },
      signal,
    },
  )
  return response.data
}

export const getReleasesByReleaseGroup = async (
  releaseGroupId: string,
  signal?: AbortSignal,
  offset = 0,
): Promise<MusicBrainzReleaseBrowseResponse> => {
  const response = await musicbrainzApi.get<MusicBrainzReleaseBrowseResponse>(
    `release/`,
    {
      params: {
        'release-group': releaseGroupId,
        limit: 10,
        offset,
      },
      signal,
    },
  )
  return response.data
}

export const getReleaseById = async (
  id: string,
  signal?: AbortSignal,
): Promise<MusicBrainzReleaseDetails> => {
  const response = await musicbrainzApi.get<MusicBrainzReleaseDetails>(
    `release/${encodeURIComponent(id)}`,
    {
      params: { inc: 'recordings' },
      signal,
    },
  )
  return response.data
}

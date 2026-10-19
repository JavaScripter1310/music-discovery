import axios from 'axios'
import { waitForMusicBrainzSlot } from './musicbrainzRateLimit'

export const musicbrainzApi = axios.create({
  baseURL: 'https://musicbrainz.org/ws/2/',
  timeout: 15000,
  params: { fmt: 'json' },
})

musicbrainzApi.interceptors.request.use(async (config) => {
  await waitForMusicBrainzSlot()
  return config
})

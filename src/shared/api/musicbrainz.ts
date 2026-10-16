import axios from 'axios'

export const musicbrainzApi = axios.create({
  baseURL: 'https://musicbrainz.org/ws/2/',
  timeout: 15000,
  params: { fmt: 'json' },
})

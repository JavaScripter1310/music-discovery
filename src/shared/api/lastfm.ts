import axios from 'axios'

export const lastfmApi = axios.create({
  baseURL: 'https://ws.audioscrobbler.com/2.0/',
  timeout: 15000,
  params: {
    api_key: import.meta.env.VITE_LASTFM_API_KEY,
    format: 'json',
  },
})

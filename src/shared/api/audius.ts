import axios from 'axios'

export const audiusApi = axios.create({
  baseURL: 'https://api.audius.co/v1/',
  timeout: 15000,
  params: { app_name: 'MusicDiscovery' },
})

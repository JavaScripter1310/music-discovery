import axios from 'axios'

export const audioDbApi = axios.create({
  baseURL: 'https://www.theaudiodb.com/api/v1/json/123/',
  timeout: 10000,
})

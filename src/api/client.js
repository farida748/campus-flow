
import axios from 'axios'
import { env } from '../config/env'

const apiClient = axios.create({
  baseURL: env.API_BASE_URL,
})

apiClient.interceptors.request.use((config) => {
  config.headers['x-api-key'] = env.API_KEY
  return config
})

export default apiClient
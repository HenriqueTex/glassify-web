import axios from 'axios'

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3333'

export const TOKEN_KEY = 'glassify_token'
export const COOKIE_NAME = 'glassify_token'

/**
 * Instância base do Axios compartilhada entre client e server.
 * Interceptors são adicionados pelo AxiosProvider (client-side)
 * ou manualmente nas chamadas server-side.
 */
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

export default axiosInstance

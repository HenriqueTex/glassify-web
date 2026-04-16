"use client"

import axiosInstance, { TOKEN_KEY, COOKIE_NAME } from './axios'

// ── Token helpers ──────────────────────────────────────────────────────────

export function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
  const maxAge = 60 * 60 * 24 * 7 // 7 dias
  document.cookie = `${COOKIE_NAME}=${token}; path=/; max-age=${maxAge}; SameSite=Lax`
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
  document.cookie = `${COOKIE_NAME}=; path=/; max-age=0`
}

// ── Interceptors (chamados pelo AxiosProvider no lado do cliente) ───────────

export function setupClientInterceptors(): void {
  // Request: injeta o Bearer token em todas as requisições
  axiosInstance.interceptors.request.use((config) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  // Response: em 401, limpa o token e redireciona para o login
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        clearToken()
        window.location.href = '/'
      }
      return Promise.reject(error)
    }
  )
}

// ── API helpers (reutilizam a instância configurada) ───────────────────────

export const api = {
  get: <T>(path: string) =>
    axiosInstance.get<T>(path).then((r) => r.data),

  post: <T>(path: string, body: unknown) =>
    axiosInstance.post<T>(path, body).then((r) => r.data),

  put: <T>(path: string, body: unknown) =>
    axiosInstance.put<T>(path, body).then((r) => r.data),

  delete: <T>(path: string) =>
    axiosInstance.delete<T>(path).then((r) => r.data),
}

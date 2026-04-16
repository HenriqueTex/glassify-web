import axios from 'axios'
import { cookies } from 'next/headers'
import { API_BASE_URL } from './axios'

/**
 * Cria uma instância Axios isolada para uso em Server Components.
 * Lê o token do cookie da requisição atual via next/headers.
 */
async function createServerClient() {
  const store = await cookies()
  const token = store.get('glassify_token')?.value ?? null

  return axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    timeout: 15000,
  })
}

export async function serverGet<T>(path: string): Promise<T> {
  const client = await createServerClient()
  const res = await client.get<T>(path)
  return res.data
}

export async function serverPost<T>(path: string, body: unknown): Promise<T> {
  const client = await createServerClient()
  const res = await client.post<T>(path, body)
  return res.data
}

export async function serverPut<T>(path: string, body: unknown): Promise<T> {
  const client = await createServerClient()
  const res = await client.put<T>(path, body)
  return res.data
}

export async function serverDelete<T>(path: string): Promise<T> {
  const client = await createServerClient()
  const res = await client.delete<T>(path)
  return res.data
}

import { api } from '@/lib/api-client'
import type { Patient } from '@/lib/types/patient'
import type { MetaPagination, RequestData } from '@/components/ui/data-table/data-table'

// Normalize API response: backend returns numeric id and createdAt instead of registrationDate
function normalize(raw: Record<string, unknown>): Patient {
  return {
    ...(raw as unknown as Patient),
    id: String(raw.id),
    registrationDate: (raw.createdAt as string)?.split('T')[0] ?? '',
    allergies: (raw.allergies as string[]) ?? [],
    conditions: (raw.conditions as string[]) ?? [],
  }
}

export async function fetchPatients(
  params: RequestData
): Promise<{ data: Patient[]; meta: MetaPagination }> {
  const {
    formData = {},
    page = 0,
    perPage = 10,
    sortColumn = 'name',
    sortBy = 'asc',
  } = params

  const qs = new URLSearchParams({
    page: String(page + 1),
    perPage: String(perPage),
    sortColumn,
    sortBy,
    ...(formData.name ? { name: formData.name } : {}),
    ...(formData.cpf ? { cpf: formData.cpf } : {}),
    ...(formData.status ? { status: formData.status } : {}),
    ...(formData.gender ? { gender: formData.gender } : {}),
  })

  const result = await api.get<{ data: Record<string, unknown>[]; meta: MetaPagination }>(
    `/patients?${qs.toString()}`
  )

  return {
    data: result.data.map(normalize),
    meta: result.meta,
  }
}

export async function getPatients(): Promise<Patient[]> {
  const result = await api.get<{ data: Record<string, unknown>[] }>('/patients?perPage=500')
  return result.data.map(normalize)
}

export async function getPatientById(id: string): Promise<Patient | null> {
  try {
    const raw = await api.get<Record<string, unknown>>(`/patients/${id}`)
    return normalize(raw)
  } catch {
    return null
  }
}

export async function createPatient(
  data: Omit<Patient, 'id' | 'patientNumber' | 'registrationDate'>
): Promise<Patient> {
  const raw = await api.post<Record<string, unknown>>('/patients', data)
  return normalize(raw)
}

export async function updatePatient(
  id: string,
  data: Partial<Patient>
): Promise<Patient | null> {
  try {
    const raw = await api.put<Record<string, unknown>>(`/patients/${id}`, data)
    return normalize(raw)
  } catch {
    return null
  }
}

export async function deletePatient(id: string): Promise<void> {
  await api.delete(`/patients/${id}`)
}

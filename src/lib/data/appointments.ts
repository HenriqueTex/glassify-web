import { api } from '@/lib/api-client'
import type { Appointment } from '@/lib/types/appointment'

function normalize(raw: Record<string, unknown>): Appointment {
  return {
    ...(raw as unknown as Appointment),
    id: String(raw.id),
    patientId: String(raw.patientId),
    dentistId: String(raw.dentistId),
  }
}

export async function getAppointments(): Promise<Appointment[]> {
  const result = await api.get<{ data: Record<string, unknown>[] }>('/appointments?perPage=500')
  return result.data.map(normalize)
}

export async function getAppointmentsByPatientId(patientId: string): Promise<Appointment[]> {
  const result = await api.get<{ data: Record<string, unknown>[] }>(
    `/appointments/patient/${patientId}?perPage=100`
  )
  return result.data.map(normalize)
}

export async function getAppointmentById(id: string): Promise<Appointment | null> {
  try {
    const raw = await api.get<Record<string, unknown>>(`/appointments/${id}`)
    return normalize(raw)
  } catch {
    return null
  }
}

export async function createAppointment(
  data: Omit<Appointment, 'id'>
): Promise<Appointment> {
  const raw = await api.post<Record<string, unknown>>('/appointments', data)
  return normalize(raw)
}

export async function updateAppointment(
  id: string,
  data: Partial<Appointment>
): Promise<Appointment | null> {
  try {
    const raw = await api.put<Record<string, unknown>>(`/appointments/${id}`, data)
    return normalize(raw)
  } catch {
    return null
  }
}

export async function deleteAppointment(id: string): Promise<void> {
  await api.delete(`/appointments/${id}`)
}

export async function getAppointmentsByDentistId(dentistId: string): Promise<Appointment[]> {
  const result = await api.get<{ data: Record<string, unknown>[] }>(
    `/appointments?dentistId=${dentistId}&perPage=500`
  )
  return result.data.map(normalize)
}

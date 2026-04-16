export type AppointmentStatus =
  | "confirmed"
  | "awaiting"
  | "checked-in"
  | "in-progress"
  | "completed"
  | "cancelled"
  | "no-show";

export interface ClinicalNotes {
  procedure: string;    // procedimento realizado
  findings: string;     // achados clínicos
  conduct: string;      // conduta / prescrição
}

export interface Appointment {
  id: string;
  patientId: string;
  dentistId: string;
  dentistName: string;
  date: string;                   // ISO date yyyy-mm-dd
  time: string;                   // "HH:MM"
  duration: number;               // minutes (planned)
  treatment: string;
  suite: string;
  status: AppointmentStatus;
  notes?: string;
  price?: number;
  paymentStatus?: "pending" | "paid" | "partial";

  // ── Consultation tracking ──────────────────────────────
  startedAt?: string;             // ISO datetime — when dentist clicked "Start"
  completedAt?: string;           // ISO datetime — when finalized
  pausedDuration?: number;        // total minutes paused during consultation
  elapsedMinutes?: number;        // actual working time (excluding pauses)

  // ── Cancellation metadata ──────────────────────────────
  cancelledBy?: "patient" | "dentist";
  cancellationReason?: string;

  // ── Structured clinical notes ──────────────────────────
  clinicalNotes?: ClinicalNotes;
}

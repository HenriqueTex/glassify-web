"use client";

import Link from "next/link";
import type { Appointment } from "@/lib/types/appointment";

// ── Constants ───────────────────────────────────────────────────────────────

export const GRID_START_HOUR = 7;   // 07:00
export const SLOT_HEIGHT_PX  = 56;  // height of each 30-min slot in pixels

// ── Status styles (inline colours — no Tailwind purge issues) ────────────────

const STATUS_STYLE: Record<
	string,
	{ bg: string; accentColor: string; dotColor: string; textColor: string; label: string }
> = {
	confirmed:    { bg: "rgba(99,102,241,0.10)",  accentColor: "#6366f1", dotColor: "#6366f1", textColor: "#4338ca", label: "Confirmada"  },
	awaiting:     { bg: "rgba(245,158,11,0.10)",  accentColor: "#f59e0b", dotColor: "#f59e0b", textColor: "#b45309", label: "Aguardando"  },
	"checked-in": { bg: "rgba(14,165,233,0.10)",  accentColor: "#0ea5e9", dotColor: "#0ea5e9", textColor: "#0369a1", label: "Check-in"    },
	"in-progress":{ bg: "rgba(74,75,215,0.12)",   accentColor: "#4a4bd7", dotColor: "#4a4bd7", textColor: "#3730a3", label: "Em atend."   },
	completed:    { bg: "rgba(16,185,129,0.08)",  accentColor: "#10b981", dotColor: "#10b981", textColor: "#065f46", label: "Concluída"   },
	cancelled:    { bg: "rgba(172,49,73,0.08)",   accentColor: "#ac3149", dotColor: "#ac3149", textColor: "#7f1d1d", label: "Cancelada"   },
	"no-show":    { bg: "rgba(150,150,160,0.10)", accentColor: "#9ca3af", dotColor: "#9ca3af", textColor: "#6b7280", label: "Faltou"      },
};

// ── Compute chip top + height ─────────────────────────────────────────────────

export function getChipMetrics(appt: Appointment): { topPx: number; heightPx: number } {
	const [h, m] = appt.time.split(":").map(Number);
	const startMinutes = (h - GRID_START_HOUR) * 60 + m;
	const topPx    = (startMinutes / 30) * SLOT_HEIGHT_PX;
	const heightPx = Math.max((appt.duration / 30) * SLOT_HEIGHT_PX, SLOT_HEIGHT_PX * 0.85);
	return { topPx, heightPx };
}

// ── Component ─────────────────────────────────────────────────────────────────

interface AppointmentChipProps {
	appointment:  Appointment;
	patientName?: string;
	columnIndex?: number;
}

export function AppointmentChip({ appointment, patientName, columnIndex = 0 }: AppointmentChipProps) {
	const { topPx, heightPx } = getChipMetrics(appointment);
	const s       = STATUS_STYLE[appointment.status] ?? STATUS_STYLE.awaiting;
	const isShort = heightPx < SLOT_HEIGHT_PX * 1.5;

	return (
		<Link
			href={`/schedules/${appointment.id}`}
			className="absolute left-1 right-1 group"
			style={{ top: `${topPx}px`, height: `${heightPx}px`, zIndex: 10 + columnIndex }}
		>
			<div
				className="h-full w-full overflow-hidden px-2 py-1 transition-all duration-150 hover:brightness-95 hover:shadow-lg cursor-pointer select-none"
				style={{
					background:       s.bg,
					backdropFilter:   "blur(8px)",
					WebkitBackdropFilter: "blur(8px)",
					borderRadius:     "4px",
					border:           "1px solid rgba(255,255,255,0.25)",
					borderLeft:       `3px solid ${s.accentColor}`,
				}}
			>
				{/* Time + dot row */}
				<div className="flex items-center gap-1.5 mb-0.5">
					<span
						className="shrink-0 size-1.5 rounded-full"
						style={{ backgroundColor: s.dotColor }}
					/>
					<span className="text-[10px] font-bold leading-none" style={{ color: s.textColor }}>
						{appointment.time}
					</span>
				</div>

				{/* Treatment */}
				<p
					className={`font-bold leading-tight line-clamp-2 ${isShort ? "text-[10px]" : "text-xs"}`}
					style={{ color: "var(--on-surface)" }}
				>
					{appointment.treatment}
				</p>

				{/* Patient name */}
				{!isShort && patientName && (
					<p className="text-[10px] text-on-surface-variant mt-0.5 truncate">
						{patientName}
					</p>
				)}

				{/* Dentist (tall chips only) */}
				{heightPx >= SLOT_HEIGHT_PX * 2.5 && (
					<p className="text-[10px] text-on-surface-variant mt-0.5 flex items-center gap-1 truncate">
						<span className="material-symbols-outlined text-[12px]">stethoscope</span>
						{appointment.dentistName}
					</p>
				)}
			</div>
		</Link>
	);
}

"use client";

import { useState, useMemo, useCallback } from "react";
import { GlassButton } from "@/components/ui/glass-button";
import { AppointmentChip, GRID_START_HOUR, SLOT_HEIGHT_PX } from "./appointment-chip";
import { AppointmentModal } from "./appointment-modal";
import { getAppointments } from "@/lib/data/appointments";
import type { Appointment } from "@/lib/types/appointment";

// ── Constants ────────────────────────────────────────────────────────────────

const GRID_END_HOUR = 20;
const TOTAL_SLOTS   = (GRID_END_HOUR - GRID_START_HOUR) * 2; // 26 slots × 30 min
const DAYS_PT       = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MONTHS_PT     = [
	"Janeiro","Fevereiro","Março","Abril","Maio","Junho",
	"Julho","Agosto","Setembro","Outubro","Novembro","Dezembro",
];

// ── Helpers ──────────────────────────────────────────────────────────────────

function startOfWeek(date: Date): Date {
	const d = new Date(date);
	d.setDate(d.getDate() - d.getDay());
	d.setHours(0, 0, 0, 0);
	return d;
}

function addDays(date: Date, n: number): Date {
	const d = new Date(date);
	d.setDate(d.getDate() + n);
	return d;
}

function toISODate(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

function slotLabel(slotIndex: number): string {
	const total = GRID_START_HOUR * 60 + slotIndex * 30;
	return `${Math.floor(total / 60).toString().padStart(2, "0")}:${(total % 60).toString().padStart(2, "0")}`;
}

function slotTime(slotIndex: number): string {
	return slotLabel(slotIndex);
}

// ── Types ────────────────────────────────────────────────────────────────────

type ViewMode = "week" | "day";

interface Patient { id: string; name: string; avatarUrl?: string; }

interface SelectedSlot { date: string; time: string; }

interface ScheduleCalendarProps {
	appointments: Appointment[];
	patients: Patient[];
}

// ── NowIndicator ─────────────────────────────────────────────────────────────

function NowIndicator() {
	const now = new Date();
	const minutes = (now.getHours() - GRID_START_HOUR) * 60 + now.getMinutes();
	if (minutes < 0 || minutes > (GRID_END_HOUR - GRID_START_HOUR) * 60) return null;
	const topPx = (minutes / 30) * SLOT_HEIGHT_PX;
	return (
		<div
			className="absolute left-0 right-0 z-20 pointer-events-none flex items-center"
			style={{ top: `${topPx}px` }}
		>
			<span className="shrink-0 size-2 rounded-full bg-error shadow-[0_0_6px_2px_rgba(172,49,73,0.4)]" />
			<div className="flex-1 h-px bg-error/60" />
		</div>
	);
}

// ── DayColumn ─────────────────────────────────────────────────────────────────

function DayColumn({
	date,
	appointments,
	patients,
	isToday,
	onSlotClick,
}: {
	date: Date;
	appointments: Appointment[];
	patients: Patient[];
	isToday: boolean;
	onSlotClick: (date: string, time: string) => void;
}) {
	const totalHeight = TOTAL_SLOTS * SLOT_HEIGHT_PX;
	const iso = toISODate(date);

	return (
		<div
			className="relative flex-1 min-w-0 border-r border-outline-variant/20 last:border-r-0"
			style={{ height: `${totalHeight}px` }}
		>
			{/* ── Clickable slot cells (z-1, below chips at z-10) ── */}
			{Array.from({ length: TOTAL_SLOTS }).map((_, i) => (
				<button
					key={i}
					type="button"
					onClick={() => onSlotClick(iso, slotTime(i))}
					className={`
						absolute left-0 right-0 w-full group
						border-t transition-colors duration-100
						hover:bg-primary/5 focus-visible:bg-primary/8 focus-visible:outline-none
						${i % 2 === 0 ? "border-outline-variant/30" : "border-outline-variant/10"}
					`}
					style={{
						top:    `${i * SLOT_HEIGHT_PX}px`,
						height: `${SLOT_HEIGHT_PX}px`,
						zIndex: 1,
					}}
					aria-label={`Agendar em ${slotTime(i)}`}
				>
					{/* Hover time label */}
					<span className="absolute left-1 top-0.5 text-[9px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none select-none">
						{slotTime(i)}
					</span>
					{/* Subtle + icon on hover */}
					<span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
						<span className="material-symbols-outlined text-primary/40 text-sm">add</span>
					</span>
				</button>
			))}

			{/* ── Now indicator ── */}
			{isToday && <NowIndicator />}

			{/* ── Appointment chips (z-10, above slots) ── */}
			{appointments.map((appt, idx) => {
				const patient = patients.find((p) => p.id === appt.patientId);
				return (
					<AppointmentChip
						key={appt.id}
						appointment={appt}
						patientName={patient?.name}
						columnIndex={idx}
					/>
				);
			})}
		</div>
	);
}

// ── ScheduleCalendar ──────────────────────────────────────────────────────────

export function ScheduleCalendar({ appointments: initialAppointments, patients }: ScheduleCalendarProps) {
	const [view, setView]               = useState<ViewMode>("week");
	const [currentDate, setCurrentDate] = useState<Date>(() => new Date());
	const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
	const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(null);

	const weekStart = useMemo(() => startOfWeek(currentDate), [currentDate]);
	const weekDates = useMemo(
		() => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
		[weekStart]
	);

	const viewDates = view === "week" ? weekDates : [currentDate];
	const todayISO  = toISODate(new Date());

	const apptsByDate = useMemo(() => {
		const map: Record<string, Appointment[]> = {};
		for (const a of appointments) {
			(map[a.date] ??= []).push(a);
		}
		return map;
	}, [appointments]);

	function navigate(dir: 1 | -1) {
		setCurrentDate((prev) => {
			const d = new Date(prev);
			d.setDate(d.getDate() + dir * (view === "week" ? 7 : 1));
			return d;
		});
	}

	const handleSlotClick = useCallback((date: string, time: string) => {
		setSelectedSlot({ date, time });
	}, []);

	async function handleModalCreated() {
		// Pull the updated store (includes newly created appointment)
		const fresh = await getAppointments();
		setAppointments(fresh);
		setSelectedSlot(null);
	}

	const headerLabel = useMemo(() => {
		if (view === "day") {
			return currentDate.toLocaleDateString("pt-BR", {
				weekday: "long", day: "numeric", month: "long", year: "numeric",
			});
		}
		const s = weekDates[0], e = weekDates[6];
		if (s.getMonth() === e.getMonth())
			return `${s.getDate()} – ${e.getDate()} de ${MONTHS_PT[s.getMonth()]} ${s.getFullYear()}`;
		return `${s.getDate()} ${MONTHS_PT[s.getMonth()].slice(0,3)} – ${e.getDate()} ${MONTHS_PT[e.getMonth()].slice(0,3)} ${e.getFullYear()}`;
	}, [view, currentDate, weekDates]);

	const TIME_COL_W = 52;

	return (
		<>
			<div className="flex flex-col h-full">
				{/* ── Toolbar ─────────────────────────────────────────────────── */}
				<div className="flex flex-wrap items-center justify-between gap-3 mb-4">
					<div className="flex items-center gap-2">
						<button
							onClick={() => navigate(-1)}
							className="flex items-center justify-center size-9 rounded-xl text-on-surface-variant hover:bg-white/40 transition-colors"
							aria-label="Anterior"
						>
							<span className="material-symbols-outlined text-xl">chevron_left</span>
						</button>

						<span className="text-base font-bold text-on-surface min-w-[220px] text-center capitalize">
							{headerLabel}
						</span>

						<button
							onClick={() => navigate(1)}
							className="flex items-center justify-center size-9 rounded-xl text-on-surface-variant hover:bg-white/40 transition-colors"
							aria-label="Próximo"
						>
							<span className="material-symbols-outlined text-xl">chevron_right</span>
						</button>

						<button
							onClick={() => setCurrentDate(new Date())}
							className="text-xs font-bold text-primary px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors"
						>
							Hoje
						</button>
					</div>

					<div className="flex items-center gap-2">
						<div className="flex rounded-xl overflow-hidden ring-1 ring-outline-variant/40 bg-white/30">
							{(["week", "day"] as const).map((v) => (
								<button
									key={v}
									onClick={() => setView(v)}
									className={`px-4 py-1.5 text-xs font-bold transition-all ${
										view === v ? "bg-primary text-white" : "text-on-surface-variant hover:bg-white/30"
									}`}
								>
									{v === "week" ? "Semana" : "Dia"}
								</button>
							))}
						</div>

						<GlassButton
							variant="primary"
							className="px-4 py-2 gap-1.5 text-sm"
							onClick={() => {
								const iso = toISODate(view === "day" ? currentDate : new Date());
								setSelectedSlot({ date: iso, time: "09:00" });
							}}
						>
							<span className="material-symbols-outlined text-base">add</span>
							Agendar
						</GlassButton>
					</div>
				</div>

				{/* ── Calendar grid ─────────────────────────────────────────── */}
				<div
					className="flex-1 rounded-3xl overflow-hidden"
					style={{
						background: "rgba(255,255,255,0.25)",
						backdropFilter: "blur(40px)",
						WebkitBackdropFilter: "blur(40px)",
						border: "1px solid rgba(255,255,255,0.4)",
						boxShadow: "0 40px 100px rgba(74,75,215,0.05)",
					}}
				>
					{/* Day header row */}
					<div
						className="flex border-b border-outline-variant/30 sticky top-0 z-30 pr-[6px]"
						style={{ background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)" }}
					>
						<div style={{ width: TIME_COL_W, minWidth: TIME_COL_W }} className="shrink-0 border-r border-outline-variant/20" />

						{viewDates.map((date) => {
							const iso       = toISODate(date);
							const isToday   = iso === todayISO;
							const apptCount = (apptsByDate[iso] ?? []).length;

							return (
								<div
									key={iso}
									className="flex-1 min-w-0 flex flex-col items-center justify-center py-3 gap-0.5 border-r border-outline-variant/20 last:border-r-0"
								>
									<span className={`text-[10px] font-bold uppercase tracking-widest ${isToday ? "text-primary" : "text-on-surface-variant"}`}>
										{DAYS_PT[date.getDay()]}
									</span>
									<span className={`text-xl font-extrabold w-9 h-9 flex items-center justify-center rounded-full ${
										isToday ? "bg-primary text-white" : "text-on-surface"
									}`}>
										{date.getDate()}
									</span>
									{apptCount > 0 && (
										<span className="text-[9px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">
											{apptCount} {apptCount === 1 ? "consulta" : "consultas"}
										</span>
									)}
								</div>
							);
						})}
					</div>

					{/* Scrollable time grid */}
					<div className="ethereal-scroll" style={{ maxHeight: "65vh" }}>
						<div className="flex" style={{ height: `${TOTAL_SLOTS * SLOT_HEIGHT_PX}px` }}>
							{/* Time labels */}
							<div className="shrink-0 border-r border-outline-variant/20 relative" style={{ width: TIME_COL_W }}>
								{Array.from({ length: TOTAL_SLOTS }).map((_, i) => (
									<div
										key={i}
										className="absolute right-2 flex items-center"
										style={{ top: `${i * SLOT_HEIGHT_PX - 8}px`, height: `${SLOT_HEIGHT_PX}px` }}
									>
										{i % 2 === 0 && (
											<span className="text-[10px] font-bold text-on-surface-variant tabular-nums">
												{slotLabel(i)}
											</span>
										)}
									</div>
								))}
							</div>

							{/* Day columns */}
							{viewDates.map((date) => {
								const iso      = toISODate(date);
								const isToday  = iso === todayISO;
								const dayAppts = apptsByDate[iso] ?? [];

								return (
									<DayColumn
										key={iso}
										date={date}
										appointments={dayAppts}
										patients={patients}
										isToday={isToday}
										onSlotClick={handleSlotClick}
									/>
								);
							})}
						</div>
					</div>
				</div>
			</div>

			{/* ── Appointment modal ─────────────────────────────────────────── */}
			{selectedSlot && (
				<AppointmentModal
					slot={selectedSlot}
					patients={patients}
					onClose={() => setSelectedSlot(null)}
					onCreated={handleModalCreated}
				/>
			)}
		</>
	);
}

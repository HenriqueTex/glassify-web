"use client";

import { useState, useCallback, useRef } from "react";
import Link from "next/link";
import { Odontogram } from "@/components/patients/odontogram";
import { AlertBanner } from "@/components/consultation/alert-banner";
import { ClinicalTimer } from "@/components/consultation/clinical-timer";
import { CancelModal } from "@/components/consultation/cancel-modal";
import { GlassButton } from "@/components/ui/glass-button";
import { api } from "@/lib/api-client";
import type { Appointment, ClinicalNotes } from "@/lib/types/appointment";
import type { Patient } from "@/lib/types/patient";

// ── Types ────────────────────────────────────────────────────────────────────

interface ConsultationWorkspaceProps {
	dentistId: string;
	dentistName: string;
	appointments: Appointment[];
	patients: Patient[];
}

type WorkspaceState = "idle" | "in-progress" | "paused";

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso: string): string {
	const d = new Date(iso + "T12:00:00");
	return d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
}

function todayISO(): string {
	return new Date().toISOString().split("T")[0];
}

// ── Sub-components ───────────────────────────────────────────────────────────

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
	return (
		<div
			className={`rounded-3xl overflow-hidden ${className}`}
			style={{
				background: "rgba(255,255,255,0.25)",
				backdropFilter: "blur(40px)",
				WebkitBackdropFilter: "blur(40px)",
				border: "1px solid rgba(255,255,255,0.4)",
				boxShadow: "0 40px 100px rgba(74,75,215,0.05)",
			}}
		>
			{children}
		</div>
	);
}

function EmptyState() {
	return (
		<GlassCard className="p-12 text-center">
			<span
				className="material-symbols-outlined text-6xl text-primary/30 mb-4 block"
				style={{ fontVariationSettings: "'FILL' 1" }}
			>
				event_available
			</span>
			<h2 className="text-xl font-extrabold text-on-surface font-headline mb-2">
				Nenhuma consulta pendente
			</h2>
			<p className="text-sm text-on-surface-variant max-w-sm mx-auto">
				Todas as consultas de hoje foram concluídas. Bom trabalho! Verifique a{" "}
				<Link href="/schedules" className="text-primary font-bold hover:underline">
					agenda
				</Link>{" "}
				para os próximos dias.
			</p>
		</GlassCard>
	);
}

// ── Main Component ───────────────────────────────────────────────────────────

export function ConsultationWorkspace({
	dentistId,
	dentistName,
	appointments: initialAppointments,
	patients,
}: ConsultationWorkspaceProps) {

	const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
	const [state, setState]               = useState<WorkspaceState>("idle");
	const [activeApptId, setActiveApptId] = useState<string | null>(null);
	const [showCancelFor, setShowCancelFor] = useState<string | null>(null);
	const [isPaused, setIsPaused]         = useState(false);
	const [pausedDuration, setPausedDuration] = useState(0);
	const pauseStartRef                   = useRef<number | null>(null);

	// Clinical notes state
	const [notes, setNotes] = useState<ClinicalNotes>({
		procedure: "",
		findings: "",
		conduct: "",
	});

	// ── Derived data ──

	const today = todayISO();

	const pendingAppointments = appointments
		.filter(
			(a: Appointment) =>
				a.dentistId === dentistId &&
				a.date === today &&
				(a.status === "confirmed" || a.status === "awaiting" || a.status === "checked-in")
		)
		.sort((a: Appointment, b: Appointment) => a.time.localeCompare(b.time));

	const nextAppointment = pendingAppointments[0] ?? null;
	const upcomingAppointments = pendingAppointments.slice(1);
	const activeAppointment = activeApptId ? appointments.find((a: Appointment) => a.id === activeApptId) : null;
	const activePatient = activeAppointment ? patients.find((p: Patient) => p.id === activeAppointment.patientId) : null;

	function getPatient(id: string): Patient | undefined {
		return patients.find((p: Patient) => p.id === id);
	}

	// ── Actions ──

	const handleStart = useCallback(async (apptId: string) => {
		const appt = appointments.find((a: Appointment) => a.id === apptId);
		if (!appt) return;

		const startedAt = new Date().toISOString();

		// Optimistic update
		setAppointments((prev) =>
			prev.map((a) => a.id === apptId ? { ...a, status: "in-progress" as const, startedAt } : a)
		);
		setActiveApptId(apptId);
		setNotes({ procedure: appt.treatment, findings: "", conduct: "" });
		setPausedDuration(0);
		setIsPaused(false);
		setState("in-progress");

		// Persist to backend
		try {
			await api.put(`/appointments/${apptId}`, {
				status: "in-progress",
				startedAt,
			});
		} catch {
			// Optimistic update already applied; backend sync will retry
		}
	}, [appointments]);

	const handlePause = useCallback(() => {
		if (isPaused) {
			// Resume
			if (pauseStartRef.current) {
				const diff = Math.floor((Date.now() - pauseStartRef.current) / 1000);
				setPausedDuration((prev) => prev + diff);
			}
			pauseStartRef.current = null;
			setIsPaused(false);
			setState("in-progress");
		} else {
			// Pause
			pauseStartRef.current = Date.now();
			setIsPaused(true);
			setState("paused");
		}
	}, [isPaused]);

	const handleFinish = useCallback(async () => {
		if (!activeApptId || !activeAppointment) return;

		const now = new Date();
		const startedAt = new Date(activeAppointment.startedAt!);
		const totalSeconds = Math.floor((now.getTime() - startedAt.getTime()) / 1000);
		const elapsedMinutes = Math.round((totalSeconds - pausedDuration) / 60);

		// Persist to backend
		try {
			await api.put(`/appointments/${activeApptId}`, {
				status: "completed",
				completedAt: now.toISOString(),
				elapsedMinutes: Math.max(1, elapsedMinutes),
				pausedDuration: Math.round(pausedDuration / 60),
				clinicalNotes: notes,
			});
		} catch {
			// Optimistic update handles UI
		}

		// Update local state
		setAppointments((prev) =>
			prev.map((a) => a.id === activeApptId ? { ...a, status: "completed" as const } : a)
		);
		setActiveApptId(null);
		setState("idle");
		setIsPaused(false);
		setPausedDuration(0);
	}, [activeApptId, activeAppointment, pausedDuration, notes]);

	const handleCancel = useCallback(
		async (type: "cancelled" | "no-show", by: "patient" | "dentist" | null, reason: string) => {
			if (!showCancelFor) return;

			// Persist to backend
			try {
				await api.put(`/appointments/${showCancelFor}`, {
					status: type,
					cancelledBy: by ?? undefined,
					cancellationReason: reason || undefined,
				});
			} catch {
				// Optimistic update handles UI
			}

			// Update local state
			setAppointments((prev) =>
				prev.map((a) => a.id === showCancelFor ? { ...a, status: type } : a)
			);
			setShowCancelFor(null);
		},
		[showCancelFor]
	);

	// ── Patient history for active appointment ──

	const patientHistory = activeAppointment
		? appointments
			.filter((a: Appointment) => a.patientId === activeAppointment.patientId && a.status === "completed" && a.id !== activeApptId)
			.sort((a: Appointment, b: Appointment) => b.date.localeCompare(a.date))
			.slice(0, 5)
		: [];

	// ════════════════════════════════════════════════════════════════════════
	// RENDER: Clinical Workspace (in-progress / paused)
	// ════════════════════════════════════════════════════════════════════════

	if ((state === "in-progress" || state === "paused") && activeAppointment && activePatient) {
		return (
			<div className="w-full max-w-7xl space-y-4">
				{/* Header bar with timer */}
				<GlassCard className="px-6 py-4">
					<div className="flex items-center justify-between flex-wrap gap-4">
						<div className="flex items-center gap-4">
							<ClinicalTimer
								startedAt={activeAppointment.startedAt!}
								isPaused={isPaused}
								pausedDuration={pausedDuration}
							/>
						</div>

						<div className="flex items-center gap-3 text-sm">
							<span className="font-bold text-on-surface">{activePatient.name}</span>
							<span className="text-on-surface-variant">·</span>
							<span className="text-on-surface-variant">{activeAppointment.treatment}</span>
							<span className="text-on-surface-variant">·</span>
							<span className="text-on-surface-variant">{activeAppointment.suite}</span>
						</div>

						<div className="flex items-center gap-2">
							<button
								onClick={handlePause}
								className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold bg-white/40 border border-white/50 hover:bg-white/60 transition-all text-on-surface-variant"
							>
								<span className="material-symbols-outlined text-base">
									{isPaused ? "play_arrow" : "pause"}
								</span>
								{isPaused ? "Retomar" : "Pausar"}
							</button>

							<GlassButton
								onClick={handleFinish}
								variant="primary"
								className="px-4 py-2 gap-1.5 text-sm"
							>
								<span className="material-symbols-outlined text-base">check_circle</span>
								Finalizar Atendimento
							</GlassButton>
						</div>
					</div>
				</GlassCard>

				{/* Alert banners */}
				<AlertBanner patient={activePatient} />

				{/* Main content: 2-column layout */}
				<div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
					{/* Left: Odontogram + Notes (3 cols) */}
					<div className="lg:col-span-3 space-y-4">
						{/* Odontogram */}
						<GlassCard className="p-6">
							<h3 className="text-sm font-extrabold text-on-surface uppercase tracking-widest mb-4 flex items-center gap-2">
								<span className="material-symbols-outlined text-primary text-base">dentistry</span>
								Odontograma
							</h3>
							<Odontogram readOnly={false} />
						</GlassCard>

						{/* Structured clinical notes */}
						<GlassCard className="p-6">
							<h3 className="text-sm font-extrabold text-on-surface uppercase tracking-widest mb-4 flex items-center gap-2">
								<span className="material-symbols-outlined text-primary text-base">clinical_notes</span>
								Registro Clínico
							</h3>

							<div className="space-y-4">
								{/* Procedure performed */}
								<div className="flex flex-col gap-1.5">
									<label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
										Procedimento Realizado
									</label>
									<input
										type="text"
										value={notes.procedure}
										onChange={(e) => setNotes((n) => ({ ...n, procedure: e.target.value }))}
										className="w-full bg-white/50 border border-white/40 rounded-xl px-3 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary/50 outline-none transition-all"
									/>
								</div>

								{/* Findings */}
								<div className="flex flex-col gap-1.5">
									<label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
										Achados Clínicos
									</label>
									<textarea
										value={notes.findings}
										onChange={(e) => setNotes((n) => ({ ...n, findings: e.target.value }))}
										placeholder="Descreva os achados observados durante o atendimento..."
										rows={3}
										className="w-full bg-white/50 border border-white/40 rounded-xl px-3 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary/50 outline-none transition-all resize-none"
									/>
								</div>

								{/* Conduct / Prescription */}
								<div className="flex flex-col gap-1.5">
									<label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
										Conduta / Prescrição
									</label>
									<textarea
										value={notes.conduct}
										onChange={(e) => setNotes((n) => ({ ...n, conduct: e.target.value }))}
										placeholder="Prescrições, orientações, encaminhamentos..."
										rows={3}
										className="w-full bg-white/50 border border-white/40 rounded-xl px-3 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary/50 outline-none transition-all resize-none"
									/>
								</div>
							</div>
						</GlassCard>
					</div>

					{/* Right: Patient data + History (2 cols) */}
					<div className="lg:col-span-2 space-y-4">
						{/* Patient summary */}
						<GlassCard className="p-6">
							<h3 className="text-sm font-extrabold text-on-surface uppercase tracking-widest mb-4 flex items-center gap-2">
								<span className="material-symbols-outlined text-primary text-base">person</span>
								Dados do Paciente
							</h3>

							<div className="space-y-3 text-sm">
								<div className="flex items-center gap-3 pb-3 border-b border-white/20">
									<div
										className="size-12 rounded-full flex items-center justify-center text-lg font-extrabold text-white"
										style={{ background: "linear-gradient(135deg, #4a4bd7, #6366f1)" }}
									>
										{activePatient.name.charAt(0)}
									</div>
									<div>
										<p className="font-extrabold text-on-surface">{activePatient.name}</p>
										<p className="text-xs text-on-surface-variant">{activePatient.patientNumber}</p>
									</div>
								</div>

								{activePatient.allergies.length > 0 && (
									<div>
										<p className="text-[10px] font-bold uppercase tracking-widest text-error mb-1">Alergias</p>
										<div className="flex flex-wrap gap-1">
											{activePatient.allergies.map((a: string) => (
												<span key={a} className="px-2 py-0.5 rounded-full text-xs font-bold text-error bg-error/10 border border-error/20">
													⚠ {a}
												</span>
											))}
										</div>
									</div>
								)}

								{activePatient.conditions.length > 0 && (
									<div>
										<p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Condições Sistêmicas</p>
										<div className="flex flex-wrap gap-1">
											{activePatient.conditions.map((c: string) => (
												<span key={c} className="px-2 py-0.5 rounded-full text-xs font-bold text-amber-800 bg-amber-100/60 border border-amber-300/30">
													{c}
												</span>
											))}
										</div>
									</div>
								)}

								{activePatient.medications && (
									<div>
										<p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Medicamentos</p>
										<p className="text-on-surface">{activePatient.medications}</p>
									</div>
								)}

								{activePatient.isPregnant && (
									<div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-100/40 border border-amber-300/30">
										<span className="material-symbols-outlined text-sm text-amber-600" style={{ fontVariationSettings: "'FILL' 1" }}>
											pregnant_woman
										</span>
										<span className="text-xs font-bold text-amber-800">Paciente Gestante</span>
									</div>
								)}

								{activePatient.bloodType && (
									<div>
										<p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Tipo Sanguíneo</p>
										<p className="text-on-surface font-bold">{activePatient.bloodType}</p>
									</div>
								)}

								<div className="pt-2 border-t border-white/20">
									<Link
										href={`/patients/${activePatient.id}`}
										className="text-xs text-primary font-bold hover:underline flex items-center gap-1"
									>
										<span className="material-symbols-outlined text-sm">open_in_new</span>
										Ver perfil completo
									</Link>
								</div>
							</div>
						</GlassCard>

						{/* Recent history */}
						<GlassCard className="p-6">
							<h3 className="text-sm font-extrabold text-on-surface uppercase tracking-widest mb-4 flex items-center gap-2">
								<span className="material-symbols-outlined text-primary text-base">history</span>
								Histórico Recente
							</h3>

							{patientHistory.length === 0 ? (
								<p className="text-xs text-on-surface-variant italic">Sem atendimentos anteriores.</p>
							) : (
								<div className="space-y-2">
									{patientHistory.map((h: Appointment) => (
										<div key={h.id} className="flex items-start gap-3 p-2.5 rounded-xl bg-white/20">
											<span className="material-symbols-outlined text-sm text-emerald-500 mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
												check_circle
											</span>
											<div className="flex-1 min-w-0">
												<p className="text-xs font-bold text-on-surface truncate">{h.treatment}</p>
												<p className="text-[10px] text-on-surface-variant">
													{new Date(h.date + "T12:00:00").toLocaleDateString("pt-BR")} · {h.dentistName}
													{h.elapsedMinutes ? ` · ${h.elapsedMinutes}min` : ""}
												</p>
											</div>
										</div>
									))}
								</div>
							)}
						</GlassCard>
					</div>
				</div>
			</div>
		);
	}

	// ════════════════════════════════════════════════════════════════════════
	// RENDER: Queue (idle state)
	// ════════════════════════════════════════════════════════════════════════

	if (!nextAppointment) {
		return (
			<div className="w-full max-w-3xl">
				<div className="mb-6">
					<h1 className="text-3xl font-extrabold text-on-surface font-headline">Consultório</h1>
					<p className="text-sm text-on-surface-variant mt-1">{dentistName} · {formatDate(today)}</p>
				</div>
				<EmptyState />
			</div>
		);
	}

	const nextPatient = getPatient(nextAppointment.patientId);

	return (
		<div className="w-full max-w-3xl">
			<div className="mb-6">
				<h1 className="text-3xl font-extrabold text-on-surface font-headline">Consultório</h1>
				<p className="text-sm text-on-surface-variant mt-1">{dentistName} · {formatDate(today)}</p>
			</div>

			{/* Next appointment — hero card */}
			<GlassCard className="p-6 mb-4">
				<div className="flex items-center gap-2 mb-4">
					<span className="size-2.5 rounded-full bg-emerald-500 animate-pulse" />
					<span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
						Próximo Atendimento
					</span>
				</div>

				<div className="flex items-start gap-4 mb-5">
					{/* Avatar */}
					<div
						className="size-14 rounded-2xl flex items-center justify-center text-xl font-extrabold text-white shrink-0"
						style={{ background: "linear-gradient(135deg, #4a4bd7, #6366f1)" }}
					>
						{nextPatient?.name.charAt(0) ?? "?"}
					</div>

					<div className="flex-1 min-w-0">
						<h2 className="text-xl font-extrabold text-on-surface font-headline">
							{nextPatient?.name ?? "Paciente"}
						</h2>
						<p className="text-sm text-on-surface-variant mt-0.5">
							{nextAppointment.treatment}
						</p>
						<div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-on-surface-variant">
							<span className="flex items-center gap-1">
								<span className="material-symbols-outlined text-sm">schedule</span>
								{nextAppointment.time} · {nextAppointment.duration}min
							</span>
							<span className="flex items-center gap-1">
								<span className="material-symbols-outlined text-sm">meeting_room</span>
								{nextAppointment.suite}
							</span>
						</div>
					</div>
				</div>

				{/* Alert preview for the next patient */}
				{nextPatient && <AlertBanner patient={nextPatient} />}

				{/* Actions */}
				<div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/20">
					<GlassButton
						onClick={() => handleStart(nextAppointment.id)}
						variant="primary"
						className="flex-1 justify-center py-3 gap-2 text-sm"
					>
						<span className="material-symbols-outlined text-base">play_arrow</span>
						Iniciar Atendimento
					</GlassButton>

					<button
						onClick={() => setShowCancelFor(nextAppointment.id)}
						className="flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-bold text-error/80 bg-white/30 border border-white/40 hover:bg-error/5 hover:border-error/20 transition-all"
					>
						<span className="material-symbols-outlined text-base">cancel</span>
						Cancelar
					</button>
				</div>
			</GlassCard>

			{/* Upcoming appointments list */}
			{upcomingAppointments.length > 0 && (
				<GlassCard className="p-6">
					<h3 className="text-xs font-extrabold uppercase tracking-widest text-on-surface-variant mb-4">
						Consultas Seguintes — Hoje
					</h3>

					<div className="space-y-2">
						{upcomingAppointments.map((appt: Appointment) => {
							const patient = getPatient(appt.patientId);
							const hasAlerts =
								(patient?.allergies?.length ?? 0) > 0 ||
								patient?.isPregnant ||
								(patient?.conditions?.length ?? 0) > 0;

							return (
								<div
									key={appt.id}
									className="flex items-center gap-3 p-3 rounded-xl bg-white/20 hover:bg-white/30 transition-colors"
								>
									<div
										className="size-9 rounded-xl flex items-center justify-center text-sm font-extrabold text-white shrink-0"
										style={{ background: "linear-gradient(135deg, #4a4bd7, #6366f1)" }}
									>
										{patient?.name.charAt(0) ?? "?"}
									</div>
									<div className="flex-1 min-w-0">
										<div className="flex items-center gap-2">
											<p className="text-sm font-bold text-on-surface truncate">{patient?.name}</p>
											{hasAlerts && (
												<span className="material-symbols-outlined text-sm text-error" style={{ fontVariationSettings: "'FILL' 1" }}>
													warning
												</span>
											)}
										</div>
										<p className="text-xs text-on-surface-variant truncate">{appt.treatment}</p>
									</div>
									<div className="text-right shrink-0">
										<p className="text-sm font-bold text-on-surface tabular-nums">{appt.time}</p>
										<p className="text-[10px] text-on-surface-variant">{appt.duration}min · {appt.suite}</p>
									</div>
									<button
										onClick={() => setShowCancelFor(appt.id)}
										className="shrink-0 size-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error/5 transition-colors"
										title="Cancelar consulta"
									>
										<span className="material-symbols-outlined text-sm">close</span>
									</button>
								</div>
							);
						})}
					</div>
				</GlassCard>
			)}

			{/* Cancel modal */}
			{showCancelFor && (() => {
				const appt    = appointments.find((a: Appointment) => a.id === showCancelFor);
				const patient = appt ? getPatient(appt.patientId) : undefined;
				if (!appt) return null;
				return (
					<CancelModal
						patientName={patient?.name ?? "Paciente"}
						treatment={appt.treatment}
						onConfirm={handleCancel}
						onClose={() => setShowCancelFor(null)}
					/>
				);
			})()}
		</div>
	);
}

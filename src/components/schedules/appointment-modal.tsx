"use client";

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { GlassButton } from "@/components/ui/glass-button";
import { createAppointment } from "@/lib/data/appointments";

// ── Types ────────────────────────────────────────────────────────────────────

interface Patient { id: string; name: string; }

interface SelectedSlot {
	date: string;  // ISO yyyy-mm-dd
	time: string;  // HH:MM
}

interface AppointmentModalProps {
	slot: SelectedSlot;
	patients: Patient[];
	onClose: () => void;
	onCreated: () => void;
}

type FormValues = {
	patientId:   string;
	dentistId:   string;
	treatment:   string;
	duration:    number;
	suite:       string;
};

const DENTISTS = [
	{ id: "1", name: "Dr. Aris Fontaine"       },
	{ id: "2", name: "Dra. Carla Menezes"      },
	{ id: "3", name: "Dr. Paulo Vasconcelos"   },
];

const DURATIONS = [15, 30, 45, 60, 90, 120];
const SUITES    = ["Suite 01", "Suite 02", "Suite 03", "Suite 04"];

function formatDateLabel(iso: string, time: string) {
	const d = new Date(`${iso}T00:00:00`);
	return `${d.toLocaleDateString("pt-BR", {
		weekday: "long", day: "numeric", month: "long",
	})} às ${time}`;
}

// ── Component ────────────────────────────────────────────────────────────────

export function AppointmentModal({ slot, patients, onClose, onCreated }: AppointmentModalProps) {
	const overlayRef = useRef<HTMLDivElement>(null);

	const { register, handleSubmit, formState: { isSubmitting, errors } } =
		useForm<FormValues>({
			defaultValues: {
				patientId: "",
				dentistId: "1",
				treatment: "",
				duration:  60,
				suite:     "Suite 01",
			},
		});

	// Close on Escape
	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.key === "Escape") onClose();
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);

	// Lock body scroll
	useEffect(() => {
		document.body.style.overflow = "hidden";
		return () => { document.body.style.overflow = ""; };
	}, []);

	async function onSubmit(data: FormValues) {
		const dentist = DENTISTS.find((d) => d.id === data.dentistId)!;
		await createAppointment({
			patientId:     data.patientId,
			dentistId:     data.dentistId,
			dentistName:   dentist.name,
			date:          slot.date,
			time:          slot.time,
			duration:      Number(data.duration),
			treatment:     data.treatment,
			suite:         data.suite,
			status:        "confirmed",
			price:         0,
			paymentStatus: "pending",
		});
		onCreated();
	}

	return (
		/* Overlay */
		<div
			ref={overlayRef}
			className="fixed inset-0 z-[100] flex items-center justify-center p-4"
			style={{ background: "rgba(15, 20, 30, 0.45)", backdropFilter: "blur(6px)" }}
			onMouseDown={(e) => { if (e.target === overlayRef.current) onClose(); }}
		>
			{/* Modal card */}
			<div
				className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
				style={{
					background:       "rgba(255,255,255,0.55)",
					backdropFilter:   "blur(40px)",
					WebkitBackdropFilter: "blur(40px)",
					border:           "1px solid rgba(255,255,255,0.6)",
				}}
			>
				{/* Iridescent sphere decoration */}
				<div className="pointer-events-none absolute -top-12 -right-12 size-48 iridescent-sphere opacity-30 rounded-full" />

				{/* Header */}
				<div className="relative z-10 flex items-start justify-between px-6 pt-6 pb-4 border-b border-white/30">
					<div>
						<div className="flex items-center gap-2 mb-1">
							<span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
								event_available
							</span>
							<h2 className="text-lg font-extrabold text-on-surface font-headline">
								Novo Agendamento
							</h2>
						</div>
						<p className="text-xs text-on-surface-variant capitalize font-medium">
							{formatDateLabel(slot.date, slot.time)}
						</p>
					</div>

					<button
						onClick={onClose}
						className="flex items-center justify-center size-8 rounded-xl text-on-surface-variant hover:bg-black/10 transition-colors mt-0.5"
					>
						<span className="material-symbols-outlined text-lg">close</span>
					</button>
				</div>

				{/* Form */}
				<form onSubmit={handleSubmit(onSubmit)} className="relative z-10 px-6 py-5 space-y-4">
					{/* Patient */}
					<div className="flex flex-col gap-1.5">
						<label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
							Paciente *
						</label>
						<select
							{...register("patientId", { required: "Selecione um paciente" })}
							className="w-full bg-white/60 border border-white/50 focus:border-primary/50 rounded-xl px-3 py-2.5 text-sm text-on-surface outline-none transition-all appearance-none"
						>
							<option value="">Selecione um paciente...</option>
							{patients.map((p) => (
								<option key={p.id} value={p.id}>{p.name}</option>
							))}
						</select>
						{errors.patientId && (
							<p className="text-[11px] text-error font-semibold">{errors.patientId.message}</p>
						)}
					</div>

					{/* Treatment */}
					<div className="flex flex-col gap-1.5">
						<label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
							Tratamento / Procedimento *
						</label>
						<input
							{...register("treatment", { required: "Informe o tratamento" })}
							placeholder="Ex: Profilaxia e Fluoretação"
							className="w-full bg-white/60 border border-white/50 focus:border-primary/50 rounded-xl px-3 py-2.5 text-sm text-on-surface outline-none transition-all placeholder:text-on-surface-variant"
						/>
						{errors.treatment && (
							<p className="text-[11px] text-error font-semibold">{errors.treatment.message}</p>
						)}
					</div>

					{/* Row: Dentist + Duration */}
					<div className="grid grid-cols-2 gap-3">
						<div className="flex flex-col gap-1.5">
							<label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
								Dentista
							</label>
							<select
								{...register("dentistId")}
								className="w-full bg-white/60 border border-white/50 focus:border-primary/50 rounded-xl px-3 py-2.5 text-sm text-on-surface outline-none transition-all appearance-none"
							>
								{DENTISTS.map((d) => (
									<option key={d.id} value={d.id}>{d.name}</option>
								))}
							</select>
						</div>

						<div className="flex flex-col gap-1.5">
							<label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
								Duração
							</label>
							<select
								{...register("duration", { valueAsNumber: true })}
								className="w-full bg-white/60 border border-white/50 focus:border-primary/50 rounded-xl px-3 py-2.5 text-sm text-on-surface outline-none transition-all appearance-none"
							>
								{DURATIONS.map((d) => (
									<option key={d} value={d}>{d} min</option>
								))}
							</select>
						</div>
					</div>

					{/* Suite */}
					<div className="flex flex-col gap-1.5">
						<label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
							Sala / Consultório
						</label>
						<div className="flex gap-2">
							{SUITES.map((s) => (
								<label key={s} className="flex-1 cursor-pointer">
									<input type="radio" value={s} {...register("suite")} className="sr-only peer" />
									<span className="block text-center text-xs font-bold py-2 rounded-xl border border-white/50 bg-white/40 peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-all hover:bg-white/60">
										{s.replace("Suite ", "S")}
									</span>
								</label>
							))}
						</div>
					</div>

					{/* Actions */}
					<div className="flex gap-3 pt-2">
						<button
							type="button"
							onClick={onClose}
							className="flex-1 py-2.5 rounded-xl text-sm font-bold text-on-surface-variant bg-white/40 border border-white/50 hover:bg-white/60 transition-all"
						>
							Cancelar
						</button>
						<GlassButton
							type="submit"
							variant="primary"
							className="flex-1 justify-center py-2.5"
							disabled={isSubmitting}
						>
							{isSubmitting ? (
								<>
									<span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
									Agendando...
								</>
							) : (
								<>
									<span className="material-symbols-outlined text-base">event_available</span>
									Confirmar
								</>
							)}
						</GlassButton>
					</div>
				</form>
			</div>
		</div>
	);
}

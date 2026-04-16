"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GlassButton } from "@/components/ui/glass-button";
import { GlassCard } from "@/components/ui/glass-card";
import { createAppointment } from "@/lib/data/appointments";
import type { AppointmentStatus } from "@/lib/types/appointment";

type ScheduleFormData = {
	patientId: string;
	dentistId: string;
	dentistName: string;
	date: string;
	time: string;
	duration: number;
	treatment: string;
	suite: string;
	status: AppointmentStatus;
};

interface Props {
	patients: { id: string; name: string; cpf: string }[];
}

export function NewScheduleForm({ patients }: Props) {
	const router = useRouter();

	const { register, handleSubmit, formState: { isSubmitting }, setValue } = useForm<ScheduleFormData>({
		defaultValues: {
			patientId: "",
			dentistId: "1",
			dentistName: "Dr. Aris Fontaine",
			date: new Date().toISOString().split("T")[0],
			time: "09:00",
			duration: 60,
			treatment: "",
			suite: "Suite 01",
			status: "confirmed",
		},
	});

	function handleDentistChange(e: React.ChangeEvent<HTMLSelectElement>) {
		const dentists: Record<string, string> = {
			"1": "Dr. Aris Fontaine",
			"2": "Dra. Carla Menezes",
			"3": "Dr. Paulo Vasconcelos",
		};
		setValue("dentistId", e.target.value);
		setValue("dentistName", dentists[e.target.value] ?? "");
	}

	async function onSubmit(data: ScheduleFormData) {
		await createAppointment({
			...data,
			price: 0,
			paymentStatus: "pending",
		});
		router.push("/schedules");
	}

	return (
		<div className="w-full max-w-3xl space-y-4">
			<div className="flex items-center justify-between mb-4">
				<div className="flex items-center gap-3">
					<Link href="/schedules" className="flex items-center justify-center size-9 rounded-xl text-on-surface-variant hover:bg-white/30 transition-colors">
						<span className="material-symbols-outlined text-xl">arrow_back</span>
					</Link>
					<div>
						<p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Agenda</p>
						<h1 className="text-2xl font-extrabold text-on-surface font-headline">Novo Agendamento</h1>
					</div>
				</div>

				<div className="flex items-center gap-3">
					<Link href="/schedules">
						<GlassButton variant="glass" className="px-5 py-2.5 text-sm">Cancelar</GlassButton>
					</Link>
					<GlassButton
						type="submit"
						variant="primary"
						className="px-5 py-2.5 text-sm"
						disabled={isSubmitting}
						onClick={handleSubmit(onSubmit)}
					>
						<span className="material-symbols-outlined text-base">save</span>
						{isSubmitting ? "Salvando..." : "Agendar"}
					</GlassButton>
				</div>
			</div>

			<GlassCard className="p-6 md:p-8 space-y-6">
				<h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2 pb-2 border-b border-white/20">
					<span className="material-symbols-outlined text-base text-primary">event</span>
					Detalhes da Consulta
				</h3>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
					<div className="flex flex-col gap-1.5 md:col-span-2">
						<label className="text-xs font-bold text-on-surface-variant">Paciente</label>
						<select {...register("patientId", { required: true })} className="w-full bg-white/50 border border-white/40 focus:border-primary/50 rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none transition-all">
							<option value="">Selecione um paciente...</option>
							{patients.map((p) => (
								<option key={p.id} value={p.id}>{p.name} ({p.cpf})</option>
							))}
						</select>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-bold text-on-surface-variant">Profissional (Dentista)</label>
						<select {...register("dentistId", { required: true })} onChange={handleDentistChange} className="w-full bg-white/50 border border-white/40 focus:border-primary/50 rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none transition-all">
							<option value="1">Dr. Aris Fontaine</option>
							<option value="2">Dra. Carla Menezes</option>
							<option value="3">Dr. Paulo Vasconcelos</option>
						</select>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-bold text-on-surface-variant">Tratamento Realizado</label>
						<input {...register("treatment", { required: true })} placeholder="Ex: Avaliação Inicial" className="w-full bg-white/50 border border-white/40 focus:border-primary/50 rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none transition-all" />
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-bold text-on-surface-variant">Data</label>
						<input type="date" {...register("date", { required: true })} className="w-full bg-white/50 border border-white/40 focus:border-primary/50 rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none transition-all" />
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-bold text-on-surface-variant">Horário</label>
						<input type="time" {...register("time", { required: true })} className="w-full bg-white/50 border border-white/40 focus:border-primary/50 rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none transition-all" />
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-bold text-on-surface-variant">Duração (minutos)</label>
						<select {...register("duration", { valueAsNumber: true, required: true })} className="w-full bg-white/50 border border-white/40 focus:border-primary/50 rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none transition-all">
							<option value="15">15 minutos</option>
							<option value="30">30 minutos</option>
							<option value="45">45 minutos</option>
							<option value="60">60 minutos</option>
							<option value="90">90 minutos</option>
							<option value="120">120 minutos</option>
						</select>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-bold text-on-surface-variant">Consultório/Sala</label>
						<select {...register("suite", { required: true })} className="w-full bg-white/50 border border-white/40 focus:border-primary/50 rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none transition-all">
							<option value="Suite 01">Suite 01</option>
							<option value="Suite 02">Suite 02</option>
							<option value="Suite 03">Suite 03</option>
							<option value="Suite 04">Suite 04</option>
						</select>
					</div>
				</div>
			</GlassCard>
		</div>
	);
}

"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GlassButton } from "@/components/ui/glass-button";
import { patientSchema, type PatientFormData } from "@/lib/schemas/patient.schema";
import { SectionPersonal } from "./patient-form/section-personal";
import { SectionContact } from "./patient-form/section-contact";
import { SectionAddress } from "./patient-form/section-address";
import { SectionHealth } from "./patient-form/section-health";
import { SectionInsurance } from "./patient-form/section-insurance";
import { SectionEmergency } from "./patient-form/section-emergency";
import { SectionDental } from "./patient-form/section-dental";

interface PatientFormProps {
	defaultValues?: Partial<PatientFormData>;
	onSubmit: (data: PatientFormData) => Promise<void> | void;
	mode: "create" | "edit";
}

export function PatientForm({ defaultValues, onSubmit, mode }: PatientFormProps) {
	const router = useRouter();

	const form = useForm<PatientFormData>({
		resolver: zodResolver(patientSchema),
		defaultValues: {
			status: "active",
			preferredContact: "whatsapp",
			allergies: [],
			conditions: [],
			medications: "",
			isSmoker: false,
			hasInsurance: false,
			...defaultValues,
		},
	});

	const { handleSubmit, formState: { isSubmitting, isDirty } } = form;

	async function submit(data: PatientFormData) {
		await onSubmit(data);
	}

	return (
		<form onSubmit={handleSubmit(submit)} className="w-full max-w-4xl space-y-4">
			{/* ── Header ──────────────────────────────────────────── */}
			<div className="flex items-center justify-between mb-2">
				<div className="flex items-center gap-3">
					<Link
						href="/patients"
						className="flex items-center justify-center size-9 rounded-xl text-on-surface-variant hover:bg-white/30 transition-colors"
					>
						<span className="material-symbols-outlined text-xl">arrow_back</span>
					</Link>
					<div>
						<p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
							Pacientes
						</p>
						<h1 className="text-2xl font-extrabold text-on-surface font-headline">
							{mode === "create" ? "Novo Paciente" : "Editar Paciente"}
						</h1>
					</div>
				</div>

				<div className="flex items-center gap-3">
					<Link href="/patients">
						<GlassButton variant="glass" className="px-5 py-2.5 text-sm">
							Cancelar
						</GlassButton>
					</Link>
					<GlassButton
						type="submit"
						variant="primary"
						className="px-5 py-2.5 text-sm"
						disabled={isSubmitting || (mode === "edit" && !isDirty)}
					>
						{isSubmitting ? (
							<>
								<span className="material-symbols-outlined text-base animate-spin">
									progress_activity
								</span>
								Salvando...
							</>
						) : (
							<>
								<span className="material-symbols-outlined text-base">save</span>
								{mode === "create" ? "Cadastrar" : "Salvar alterações"}
							</>
						)}
					</GlassButton>
				</div>
			</div>

			{/* ── Sections ────────────────────────────────────────── */}
			<SectionPersonal form={form} />
			<SectionContact form={form} />
			<SectionAddress form={form} />
			<SectionHealth form={form} />
			<SectionInsurance form={form} />
			<SectionEmergency form={form} />
			<SectionDental form={form} />
		</form>
	);
}

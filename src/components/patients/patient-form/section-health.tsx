"use client";

import { useWatch } from "react-hook-form";
import type { UseFormReturn } from "react-hook-form";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassInput } from "@/components/ui/glass-input";
import { TagInput } from "@/components/patients/tag-input";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

interface Props {
	form: UseFormReturn<PatientFormData>;
}

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export function SectionHealth({ form }: Props) {
	const { register, control, setValue, formState: { errors } } = form;

	const allergies = useWatch({ control, name: "allergies" }) ?? [];
	const conditions = useWatch({ control, name: "conditions" }) ?? [];
	const gender = useWatch({ control, name: "gender" });

	return (
		<GlassCard className="p-6 space-y-5">
			<h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
				<span className="material-symbols-outlined text-base text-primary">favorite</span>
				Saúde
			</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div className="space-y-2">
					<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
						Tipo Sanguíneo
					</label>
					<select
						{...register("bloodType")}
						className="glass-input w-full py-4 px-4 rounded-2xl text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
					>
						<option value="">Não informado</option>
						{BLOOD_TYPES.map((t) => (
							<option key={t} value={t}>{t}</option>
						))}
					</select>
				</div>

				<div className="flex items-end gap-6 pb-1">
					<label className="flex items-center gap-2 cursor-pointer">
						<input
							type="checkbox"
							{...register("isSmoker")}
							className="w-4 h-4 rounded accent-primary"
						/>
						<span className="text-sm font-medium text-on-surface">Fumante</span>
					</label>

					{gender === "female" && (
						<label className="flex items-center gap-2 cursor-pointer">
							<input
								type="checkbox"
								{...register("isPregnant")}
								className="w-4 h-4 rounded accent-primary"
							/>
							<span className="text-sm font-medium text-on-surface">Gestante</span>
						</label>
					)}
				</div>

				<div className="md:col-span-2">
					<TagInput
						label="Alergias"
						placeholder="Ex: Penicilina, Látex..."
						value={allergies}
						onChange={(tags) => setValue("allergies", tags, { shouldDirty: true })}
					/>
				</div>

				<div className="md:col-span-2">
					<TagInput
						label="Condições pré-existentes"
						placeholder="Ex: Diabetes, Hipertensão..."
						value={conditions}
						onChange={(tags) => setValue("conditions", tags, { shouldDirty: true })}
					/>
				</div>

				<div className="md:col-span-2">
					<GlassInput
						label="Medicamentos em uso"
						icon="medication"
						placeholder="Liste os medicamentos e dosagens..."
						{...register("medications")}
					/>
				</div>
			</div>
		</GlassCard>
	);
}

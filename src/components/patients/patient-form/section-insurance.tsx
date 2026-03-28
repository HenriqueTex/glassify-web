"use client";

import { useWatch } from "react-hook-form";
import type { UseFormReturn } from "react-hook-form";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassInput } from "@/components/ui/glass-input";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

interface Props {
	form: UseFormReturn<PatientFormData>;
}

export function SectionInsurance({ form }: Props) {
	const { register, control } = form;
	const hasInsurance = useWatch({ control, name: "hasInsurance" });

	return (
		<GlassCard className="p-6 space-y-5">
			<h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
				<span className="material-symbols-outlined text-base text-primary">health_and_safety</span>
				Convênio
			</h2>

			<label className="flex items-center gap-3 cursor-pointer">
				<input
					type="checkbox"
					{...register("hasInsurance")}
					className="w-4 h-4 rounded accent-primary"
				/>
				<span className="text-sm font-medium text-on-surface">Paciente possui convênio</span>
			</label>

			{hasInsurance && (
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
					<GlassInput
						label="Plano"
						icon="corporate_fare"
						placeholder="Ex: Unimed, Bradesco..."
						{...register("insurancePlan")}
					/>
					<GlassInput
						label="Nº Carteirinha"
						icon="credit_card"
						placeholder="Número do beneficiário"
						{...register("insuranceCardNumber")}
					/>
					<GlassInput
						label="Validade"
						type="date"
						icon="event"
						{...register("insuranceValidity")}
					/>
				</div>
			)}
		</GlassCard>
	);
}

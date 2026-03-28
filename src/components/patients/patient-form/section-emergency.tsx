import type { UseFormReturn } from "react-hook-form";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassInput } from "@/components/ui/glass-input";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

interface Props {
	form: UseFormReturn<PatientFormData>;
}

export function SectionEmergency({ form }: Props) {
	const { register, formState: { errors } } = form;

	return (
		<GlassCard className="p-6 space-y-5">
			<h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
				<span className="material-symbols-outlined text-base text-primary">emergency</span>
				Contato de Emergência
			</h2>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<GlassInput
					label="Nome *"
					icon="person"
					placeholder="Nome completo"
					errorMessage={errors.emergencyName?.message}
					{...register("emergencyName")}
				/>
				<GlassInput
					label="Parentesco *"
					icon="group"
					placeholder="Ex: Cônjuge, Filho, Mãe..."
					errorMessage={errors.emergencyRelationship?.message}
					{...register("emergencyRelationship")}
				/>
				<GlassInput
					label="Telefone *"
					icon="phone"
					placeholder="(00) 00000-0000"
					errorMessage={errors.emergencyPhone?.message}
					{...register("emergencyPhone")}
				/>
			</div>
		</GlassCard>
	);
}

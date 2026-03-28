import type { UseFormReturn } from "react-hook-form";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassInput } from "@/components/ui/glass-input";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

interface Props {
	form: UseFormReturn<PatientFormData>;
}

export function SectionDental({ form }: Props) {
	const { register } = form;

	return (
		<GlassCard className="p-6 space-y-5">
			<h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
				<span className="material-symbols-outlined text-base text-primary">dentistry</span>
				Histórico Odontológico
			</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div className="md:col-span-2">
					<GlassInput
						label="Queixa principal"
						icon="help_clinic"
						placeholder="Motivo da primeira consulta..."
						{...register("chiefComplaint")}
					/>
				</div>

				<GlassInput
					label="Última consulta"
					type="date"
					icon="event_available"
					{...register("lastVisitDate")}
				/>

				<GlassInput
					label="Dentista anterior"
					icon="stethoscope"
					placeholder="Nome do profissional"
					{...register("previousDentist")}
				/>

				<div className="md:col-span-2 space-y-2">
					<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
						Observações odontológicas
					</label>
					<textarea
						{...register("dentalNotes")}
						rows={3}
						placeholder="Histórico relevante, procedimentos anteriores..."
						className="glass-input w-full py-4 px-4 rounded-2xl text-sm text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
					/>
				</div>

				<div className="md:col-span-2 space-y-2">
					<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
						Observações gerais
					</label>
					<textarea
						{...register("observations")}
						rows={2}
						placeholder="Notas internas da clínica..."
						className="glass-input w-full py-4 px-4 rounded-2xl text-sm text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
					/>
				</div>
			</div>
		</GlassCard>
	);
}

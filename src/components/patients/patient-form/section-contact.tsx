import type { UseFormReturn } from "react-hook-form";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassInput } from "@/components/ui/glass-input";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

interface Props {
	form: UseFormReturn<PatientFormData>;
}

const CONTACT_OPTIONS = [
	{ value: "phone", label: "Telefone" },
	{ value: "whatsapp", label: "WhatsApp" },
	{ value: "email", label: "E-mail" },
];

export function SectionContact({ form }: Props) {
	const { register, formState: { errors } } = form;

	return (
		<GlassCard className="p-6 space-y-5">
			<h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
				<span className="material-symbols-outlined text-base text-primary">contacts</span>
				Contato
			</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<GlassInput
					label="Telefone principal *"
					icon="phone"
					placeholder="(00) 00000-0000"
					errorMessage={errors.phone?.message}
					{...register("phone")}
				/>

				<GlassInput
					label="Telefone alternativo"
					icon="phone_forwarded"
					placeholder="(00) 00000-0000"
					{...register("phoneAlt")}
				/>

				<GlassInput
					label="E-mail"
					type="email"
					icon="mail"
					placeholder="paciente@email.com"
					errorMessage={errors.email?.message}
					{...register("email")}
				/>

				<div className="space-y-2">
					<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
						Preferência de Contato
					</label>
					<select
						{...register("preferredContact")}
						className="glass-input w-full py-4 px-4 rounded-2xl text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
					>
						{CONTACT_OPTIONS.map((o) => (
							<option key={o.value} value={o.value}>{o.label}</option>
						))}
					</select>
				</div>
			</div>
		</GlassCard>
	);
}

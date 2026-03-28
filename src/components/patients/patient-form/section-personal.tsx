import type { UseFormReturn } from "react-hook-form";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassInput } from "@/components/ui/glass-input";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

interface Props {
	form: UseFormReturn<PatientFormData>;
}

const GENDER_OPTIONS = [
	{ value: "male", label: "Masculino" },
	{ value: "female", label: "Feminino" },
	{ value: "other", label: "Outro" },
];

const STATUS_OPTIONS = [
	{ value: "active", label: "Ativo" },
	{ value: "inactive", label: "Inativo" },
];

export function SectionPersonal({ form }: Props) {
	const { register, formState: { errors } } = form;

	return (
		<GlassCard className="p-6 space-y-5">
			<h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
				<span className="material-symbols-outlined text-base text-primary">person</span>
				Dados Pessoais
			</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div className="md:col-span-2">
					<GlassInput
						label="Nome completo *"
						icon="badge"
						placeholder="Nome do paciente"
						errorMessage={errors.name?.message}
						{...register("name")}
					/>
				</div>

				<GlassInput
					label="CPF *"
					icon="fingerprint"
					placeholder="000.000.000-00"
					errorMessage={errors.cpf?.message}
					{...register("cpf")}
				/>

				<GlassInput
					label="RG"
					icon="contact_page"
					placeholder="00.000.000-0"
					{...register("rg")}
				/>

				<GlassInput
					label="Data de Nascimento *"
					type="date"
					icon="cake"
					errorMessage={errors.dateOfBirth?.message}
					{...register("dateOfBirth")}
				/>

				<div className="space-y-2">
					<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
						Gênero *
					</label>
					<select
						{...register("gender")}
						className="glass-input w-full py-4 px-4 rounded-2xl text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
					>
						<option value="">Selecione...</option>
						{GENDER_OPTIONS.map((o) => (
							<option key={o.value} value={o.value}>{o.label}</option>
						))}
					</select>
					{errors.gender && (
						<p className="text-xs text-error font-medium ml-1">{errors.gender.message}</p>
					)}
				</div>

				<div className="space-y-2">
					<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
						Status
					</label>
					<select
						{...register("status")}
						className="glass-input w-full py-4 px-4 rounded-2xl text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
					>
						{STATUS_OPTIONS.map((o) => (
							<option key={o.value} value={o.value}>{o.label}</option>
						))}
					</select>
				</div>

				<GlassInput
					label="URL da Foto"
					icon="photo_camera"
					placeholder="https://..."
					{...register("avatarUrl")}
				/>
			</div>
		</GlassCard>
	);
}

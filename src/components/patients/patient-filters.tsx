"use client";

import type { UseFormReturn } from "react-hook-form";
import { GlassInput } from "@/components/ui/glass-input";
import type { PatientFilters } from "@/lib/types/patient";

interface PatientFiltersProps {
	form: UseFormReturn<PatientFilters>;
}

export function PatientFiltersPanel({ form }: PatientFiltersProps) {
	return (
		<div className="space-y-3">
			<GlassInput
				label="Nome"
				icon="person_search"
				placeholder="Buscar por nome..."
				{...form.register("name")}
			/>
			<GlassInput
				label="CPF"
				icon="badge"
				placeholder="000.000.000-00"
				{...form.register("cpf")}
			/>
			<div className="grid grid-cols-2 gap-3">
				<div className="space-y-2">
					<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
						Status
					</label>
					<select
						{...form.register("status")}
						className="glass-input w-full py-3 px-4 rounded-2xl text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
					>
						<option value="">Todos</option>
						<option value="active">Ativo</option>
						<option value="inactive">Inativo</option>
					</select>
				</div>
				<div className="space-y-2">
					<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
						Gênero
					</label>
					<select
						{...form.register("gender")}
						className="glass-input w-full py-3 px-4 rounded-2xl text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
					>
						<option value="">Todos</option>
						<option value="male">Masculino</option>
						<option value="female">Feminino</option>
						<option value="other">Outro</option>
					</select>
				</div>
			</div>
		</div>
	);
}

"use client";

import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassInput } from "@/components/ui/glass-input";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

interface Props {
	form: UseFormReturn<PatientFormData>;
}

const BR_STATES = [
	"AC","AL","AP","AM","BA","CE","DF","ES","GO","MA",
	"MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN",
	"RS","RO","RR","SC","SP","SE","TO",
];

export function SectionAddress({ form }: Props) {
	const { register, setValue, formState: { errors } } = form;
	const [loadingCep, setLoadingCep] = useState(false);

	async function fetchCep(cep: string) {
		const digits = cep.replace(/\D/g, "");
		if (digits.length !== 8) return;
		setLoadingCep(true);
		try {
			const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
			const data = await res.json();
			if (!data.erro) {
				setValue("street", data.logradouro ?? "");
				setValue("neighborhood", data.bairro ?? "");
				setValue("city", data.localidade ?? "");
				setValue("state", data.uf ?? "");
			}
		} catch {
			// silent fail
		} finally {
			setLoadingCep(false);
		}
	}

	return (
		<GlassCard className="p-6 space-y-5">
			<h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
				<span className="material-symbols-outlined text-base text-primary">home_pin</span>
				Endereço
			</h2>

			<div className="grid grid-cols-1 md:grid-cols-6 gap-4">
				<div className="md:col-span-2">
					<GlassInput
						label={loadingCep ? "Buscando CEP..." : "CEP *"}
						icon="location_on"
						placeholder="00000-000"
						errorMessage={errors.zipCode?.message}
						{...register("zipCode", {
							onBlur: (e) => fetchCep(e.target.value),
						})}
					/>
				</div>

				<div className="md:col-span-4">
					<GlassInput
						label="Rua / Logradouro *"
						icon="signpost"
						placeholder="Nome da rua"
						errorMessage={errors.street?.message}
						{...register("street")}
					/>
				</div>

				<div className="md:col-span-1">
					<GlassInput
						label="Número *"
						placeholder="Nº"
						errorMessage={errors.number?.message}
						{...register("number")}
					/>
				</div>

				<div className="md:col-span-2">
					<GlassInput
						label="Complemento"
						placeholder="Apto, Bloco..."
						{...register("complement")}
					/>
				</div>

				<div className="md:col-span-3">
					<GlassInput
						label="Bairro *"
						placeholder="Bairro"
						errorMessage={errors.neighborhood?.message}
						{...register("neighborhood")}
					/>
				</div>

				<div className="md:col-span-4">
					<GlassInput
						label="Cidade *"
						placeholder="Cidade"
						errorMessage={errors.city?.message}
						{...register("city")}
					/>
				</div>

				<div className="md:col-span-2 space-y-2">
					<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
						UF *
					</label>
					<select
						{...register("state")}
						className="glass-input w-full py-4 px-4 rounded-2xl text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
					>
						<option value="">UF</option>
						{BR_STATES.map((s) => (
							<option key={s} value={s}>{s}</option>
						))}
					</select>
					{errors.state && (
						<p className="text-xs text-error font-medium ml-1">{errors.state.message}</p>
					)}
				</div>
			</div>
		</GlassCard>
	);
}

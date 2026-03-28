"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { DataTable } from "@/components/ui/data-table/data-table";
import { patientColumns } from "@/components/patients/patient-columns";
import { PatientFiltersPanel } from "@/components/patients/patient-filters";
import { fetchPatients } from "@/lib/data/patients";
import type { PatientFilters } from "@/lib/types/patient";

export default function PatientsPage() {
	const form = useForm<PatientFilters>({
		defaultValues: {
			name: "",
			cpf: "",
			status: "",
			gender: "",
		},
	});

	return (
		<GlassCard className="w-full max-w-7xl p-8 md:p-12 flex flex-col gap-8">
			{/* ── Header ──────────────────────────────────────────── */}
			<header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
				<div className="space-y-1">
					<p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
						Lumina Dental ERP
					</p>
					<h1 className="text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight font-headline">
						Pacientes
					</h1>
					<p className="text-on-surface-variant font-medium font-body">
						Gerencie o cadastro de pacientes da clínica.
					</p>
				</div>
				<Link href="/patients/new">
					<GlassButton variant="primary" className="px-6 py-3 text-sm">
						<span className="material-symbols-outlined text-[20px]">
							person_add
						</span>
						Novo Paciente
					</GlassButton>
				</Link>
			</header>

			{/* ── DataTable ────────────────────────────────────────── */}
			<div className="relative z-10">
				<DataTable
					fetcher={fetchPatients}
					columns={patientColumns}
					form={form}
					filters={PatientFiltersPanel}
					defaultSortColumn="name"
					defaultPageSize={10}
				/>
			</div>
		</GlassCard>
	);
}

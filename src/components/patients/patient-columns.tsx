"use client";

import type { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { PatientAvatar } from "@/components/ui/patient-avatar";
import { PatientStatusBadge } from "@/components/patients/patient-status-badge";
import type { Patient } from "@/lib/types/patient";

function calcAge(dateOfBirth: string): number {
	const today = new Date();
	const birth = new Date(dateOfBirth);
	let age = today.getFullYear() - birth.getFullYear();
	const m = today.getMonth() - birth.getMonth();
	if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
	return age;
}

function formatDate(iso?: string): string {
	if (!iso) return "—";
	return new Date(iso + "T00:00:00").toLocaleDateString("pt-BR");
}

export const patientColumns: ColumnDef<Patient>[] = [
	{
		id: "name",
		header: "Paciente",
		accessorKey: "name",
		meta: { sortColumn: "name" },
		cell: ({ row }) => {
			const p = row.original;
			return (
				<div className="flex items-center gap-3">
					<PatientAvatar name={p.name} src={p.avatarUrl} />
					<div>
						<p className="font-semibold text-on-surface">{p.name}</p>
						<p className="text-xs text-on-surface-variant">
							{p.patientNumber}
						</p>
					</div>
				</div>
			);
		},
	},
	{
		id: "cpf",
		header: "CPF",
		accessorKey: "cpf",
		cell: ({ row }) => (
			<span className="font-mono text-sm text-on-surface-variant">
				{row.original.cpf}
			</span>
		),
	},
	{
		id: "phone",
		header: "Telefone",
		accessorKey: "phone",
		cell: ({ row }) => (
			<span className="text-sm text-on-surface">{row.original.phone}</span>
		),
	},
	{
		id: "dateOfBirth",
		header: "Idade",
		accessorKey: "dateOfBirth",
		meta: { sortColumn: "dateOfBirth" },
		cell: ({ row }) => {
			const age = calcAge(row.original.dateOfBirth);
			return (
				<div>
					<p className="text-sm font-medium text-on-surface">{age} anos</p>
					<p className="text-xs text-on-surface-variant">
						{formatDate(row.original.dateOfBirth)}
					</p>
				</div>
			);
		},
	},
	{
		id: "lastVisitDate",
		header: "Última Consulta",
		accessorKey: "lastVisitDate",
		meta: { sortColumn: "lastVisitDate" },
		cell: ({ row }) => (
			<span className="text-sm text-on-surface-variant">
				{formatDate(row.original.lastVisitDate)}
			</span>
		),
	},
	{
		id: "status",
		header: "Status",
		accessorKey: "status",
		cell: ({ row }) => <PatientStatusBadge status={row.original.status} />,
	},
	{
		id: "actions",
		header: "",
		enableHiding: false,
		cell: ({ row }) => (
			<div className="flex items-center justify-end gap-2">
				<Link
					href={`/patients/${row.original.id}`}
					className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-on-surface-variant transition-colors hover:bg-white/30 hover:text-on-surface"
				>
					<span className="material-symbols-outlined text-base">
						visibility
					</span>
					Ver
				</Link>
				<Link
					href={`/patients/${row.original.id}/edit`}
					className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
				>
					<span className="material-symbols-outlined text-base">
						edit
					</span>
					Editar
				</Link>
			</div>
		),
	},
];

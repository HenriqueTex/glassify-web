import { cn } from "@/lib/utils";
import type { PatientStatus } from "@/lib/types/patient";

const CONFIG: Record<PatientStatus, { label: string; color: string; dot: string }> = {
	active: {
		label: "Ativo",
		color: "text-emerald-700 bg-emerald-50",
		dot: "bg-emerald-500",
	},
	inactive: {
		label: "Inativo",
		color: "text-slate-600 bg-slate-100",
		dot: "bg-slate-400",
	},
};

export function PatientStatusBadge({
	status,
	className,
}: {
	status: PatientStatus;
	className?: string;
}) {
	const c = CONFIG[status];
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
				c.color,
				className
			)}
		>
			<span className={cn("size-1.5 rounded-full", c.dot)} />
			{c.label}
		</span>
	);
}

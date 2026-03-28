import { cn } from "@/lib/utils";

export type AppointmentStatus = "checked-in" | "confirmed" | "awaiting" | "cancelled";

const STATUS_CONFIG: Record<
	AppointmentStatus,
	{ label: string; color: string; bg: string }
> = {
	"checked-in": {
		label: "Checked-in",
		color: "text-emerald-800",
		bg: "bg-emerald-100",
	},
	confirmed: {
		label: "Confirmed",
		color: "text-indigo-800",
		bg: "bg-indigo-100",
	},
	awaiting: {
		label: "Awaiting",
		color: "text-slate-800",
		bg: "bg-slate-100",
	},
	cancelled: {
		label: "Cancelled",
		color: "text-red-800",
		bg: "bg-red-100",
	},
};

interface StatusBadgeProps {
	status: AppointmentStatus;
	className?: string;
}

/**
 * StatusBadge — Ethereal Ledger Design System
 * Pill badge for appointment/patient status.
 */
export function StatusBadge({ status, className }: StatusBadgeProps) {
	const config = STATUS_CONFIG[status];

	return (
		<span
			className={cn(
				"inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
				config.bg,
				config.color,
				className
			)}
		>
			{config.label}
		</span>
	);
}

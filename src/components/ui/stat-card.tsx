import { cn } from "@/lib/utils";

interface StatCardProps {
	icon: string;
	iconColor?: string;
	iconBg?: string;
	badge?: string;
	badgeColor?: string;
	badgeBg?: string;
	value: string;
	label: string;
	variant?: "low" | "high";
	className?: string;
}

/**
 * StatCard — Ethereal Ledger Design System
 * KPI card with icon, badge, large value and label.
 * variant "low" uses surface-container-low, "high" uses surface-container-highest.
 */
export function StatCard({
	icon,
	iconColor = "text-primary",
	iconBg = "bg-primary-container",
	badge,
	badgeColor = "text-primary",
	badgeBg = "bg-surface-container-low",
	value,
	label,
	variant = "low",
	className,
}: StatCardProps) {
	return (
		<div
			className={cn(
				"rounded-lg p-6 flex flex-col justify-between border border-white/10",
				variant === "low" ? "bg-surface-container-low" : "bg-surface-container-highest",
				className
			)}
		>
			<div className="flex justify-between items-start">
				<div className={cn("p-3 rounded-2xl", iconBg, iconColor)}>
					<span className="material-symbols-outlined">{icon}</span>
				</div>
				{badge && (
					<span
						className={cn(
							"text-xs font-bold uppercase tracking-widest px-2 py-1 rounded",
							badgeColor,
							badgeBg
						)}
					>
						{badge}
					</span>
				)}
			</div>

			<div className="mt-4">
				<p className="text-4xl font-extrabold text-on-surface leading-none">{value}</p>
				<p className="text-on-surface-variant text-sm mt-1">{label}</p>
			</div>
		</div>
	);
}

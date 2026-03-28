import { cn } from "@/lib/utils";

interface GlassCardProps {
	children: React.ReactNode;
	className?: string;
}

/**
 * GlassCard — Ethereal Ledger Design System
 * Frosted glass container with fine-grain texture and ambient glow.
 * Use for floating panels, modals, and summary cards.
 */
export function GlassCard({ children, className }: GlassCardProps) {
	return (
		<div
			className={cn(
				"glass-card fine-grain relative overflow-hidden rounded-xl",
				className
			)}
		>
			{children}
		</div>
	);
}

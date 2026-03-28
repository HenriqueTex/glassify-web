"use client";

import { cn } from "@/lib/utils";

export interface BottomNavItem {
	icon: string;
	label: string;
	href?: string;
	active?: boolean;
	filled?: boolean;
}

interface BottomNavProps {
	items?: BottomNavItem[];
	className?: string;
}

const DEFAULT_ITEMS: BottomNavItem[] = [
	{ icon: "calendar_today", label: "Calendar", active: true, filled: true },
	{ icon: "group", label: "Patients" },
	{ icon: "payments", label: "Finances" },
	{ icon: "settings", label: "Settings" },
];

/**
 * BottomNav — Ethereal Ledger Design System
 * Fixed glassmorphic bottom navigation bar. Shared layout component.
 */
export function BottomNav({ items = DEFAULT_ITEMS, className }: BottomNavProps) {
	return (
		<footer
			className={cn(
				"fixed bottom-0 left-0 right-0 z-50",
				"flex justify-around items-center",
				"px-4 pb-6 pt-3",
				"bg-white/60 backdrop-blur-2xl",
				"border-t border-white/30",
				"shadow-[0_-10px_40px_rgba(74,75,215,0.04)]",
				className
			)}
		>
			{items.map((item) => (
				<button
					key={item.label}
					aria-label={item.label}
					className={cn(
						"flex flex-col items-center justify-center px-4 py-2 rounded-full transition-all duration-300",
						item.active
							? "bg-gradient-to-br from-primary to-secondary text-on-primary"
							: "text-outline hover:text-primary"
					)}
				>
					<span
						className="material-symbols-outlined text-[22px]"
						style={
							item.active && item.filled
								? { fontVariationSettings: "'FILL' 1" }
								: undefined
						}
					>
						{item.icon}
					</span>
					<span className="font-label text-[10px] font-medium uppercase tracking-wider mt-1">
						{item.label}
					</span>
				</button>
			))}
		</footer>
	);
}

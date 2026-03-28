"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavItem {
	label: string;
	href: string;
	active?: boolean;
}

interface TopNavProps {
	title?: string;
	navItems?: NavItem[];
	className?: string;
}

const DEFAULT_NAV: NavItem[] = [
	{ label: "Dashboard", href: "/dashboard", active: true },
	{ label: "Schedules", href: "/schedules" },
	{ label: "Patients", href: "/patients" },
	{ label: "Inventory", href: "/inventory" },
];

/**
 * TopNav — Ethereal Ledger Design System
 * Glassmorphic top navigation bar. Shared layout component.
 */
export function TopNav({
	title = "Lumina Dental ERP",
	navItems = DEFAULT_NAV,
	className,
}: TopNavProps) {
	return (
		<nav
			className={cn(
				"flex justify-between items-center w-full px-6 md:px-10 py-4",
				"bg-white/40 backdrop-blur-xl",
				"border-b border-white/20",
				"shadow-[0_20px_40px_rgba(74,75,215,0.06)]",
				"z-50 sticky top-0",
				className
			)}
		>
			{/* Brand */}
			<div className="flex items-center gap-3 shrink-0">
				<span className="text-lg font-headline font-bold tracking-tight text-on-surface">
					{title}
				</span>
			</div>

			{/* Desktop Nav Links */}
			<div className="hidden md:flex items-center space-x-1">
				{navItems.map((item) => (
					<Link
						key={item.href}
						href={item.href}
						className={cn(
							"font-label text-sm tracking-tight px-3 py-1 rounded-lg transition-all",
							item.active
								? "text-primary font-semibold"
								: "text-on-surface-variant hover:bg-white/20"
						)}
					>
						{item.label}
					</Link>
				))}
			</div>

			{/* Right side actions */}
			<div className="flex items-center gap-4">
				{/* Search — hidden on mobile */}
				<div className="relative hidden sm:block">
					<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">
						search
					</span>
					<input
						type="text"
						placeholder="Search records..."
						className="pl-10 pr-4 py-2 bg-white/30 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-48 lg:w-64 backdrop-blur-md text-on-surface placeholder:text-outline-variant"
					/>
				</div>

				{/* Icon buttons */}
				<div className="flex items-center gap-2">
					<button
						aria-label="Notifications"
						className="material-symbols-outlined text-outline hover:text-primary transition-colors p-1"
					>
						notifications
					</button>
					<button
						aria-label="Help"
						className="material-symbols-outlined text-outline hover:text-primary transition-colors p-1 hidden sm:block"
					>
						help
					</button>
					{/* Avatar */}
					<div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-on-primary text-sm font-bold shadow-sm ml-1">
						DA
					</div>
				</div>
			</div>
		</nav>
	);
}

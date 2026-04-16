"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export interface SideNavItem {
	icon: string;
	label: string;
	href: string;
	filled?: boolean;
}

interface SideNavProps {
	items?: SideNavItem[];
	className?: string;
}

const DEFAULT_ITEMS: SideNavItem[] = [
	{ icon: "dashboard", label: "Dashboard", href: "/dashboard", filled: true },
	{ icon: "group", label: "Pacientes", href: "/patients" },
	{ icon: "calendar_today", label: "Agenda", href: "/schedules" },
	{ icon: "stethoscope", label: "Consultório", href: "/consultation" },
	{ icon: "payments", label: "Financeiro", href: "/finances" },
	{ icon: "settings", label: "Configurações", href: "/settings" },
];

export function SideNav({ items = DEFAULT_ITEMS, className }: SideNavProps) {
	const pathname = usePathname();

	return (
		<nav
			className={cn(
				"glass-card fine-grain rounded-2xl",
				"flex flex-col items-start gap-1 p-2",
				"w-14 hover:w-48 transition-[width] duration-300 ease-in-out",
				"group/sidenav",
				className
			)}
		>
			{items.map((item) => {
				const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

				return (
					<Link
						key={item.href}
						href={item.href}
						aria-label={item.label}
						className={cn(
							"flex items-center gap-3 h-10 w-10 px-2.5 rounded-full transition-all duration-200 shrink-0",
							"group-hover/sidenav:w-full group-hover/sidenav:rounded-xl group-hover/sidenav:px-3",
							isActive
								? "bg-linear-to-r from-primary to-primary-container text-on-primary shadow-lg hover:shadow-[0_0_20px_rgba(74,75,215,0.3)]"
								: "text-outline hover:text-primary hover:bg-white/30"
						)}
					>
						<span
							className="material-symbols-outlined text-xl shrink-0"
							style={
								isActive && item.filled
									? { fontVariationSettings: "'FILL' 1" }
									: undefined
							}
						>
							{item.icon}
						</span>
						<span className="text-[11px] font-label font-medium uppercase tracking-wider whitespace-nowrap opacity-0 group-hover/sidenav:opacity-100 transition-opacity duration-200 delay-100">
							{item.label}
						</span>
					</Link>
				);
			})}
		</nav>
	);
}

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
	{ icon: "payments", label: "Financeiro", href: "/finances" },
	{ icon: "settings", label: "Configurações", href: "/settings" },
];

export function SideNav({ items = DEFAULT_ITEMS, className }: SideNavProps) {
	const pathname = usePathname();

	return (
		<nav
			className={cn(
				"glass-card fine-grain rounded-2xl",
				"flex flex-col items-center gap-1 p-2",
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
							"relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 shrink-0",
							isActive
								? "bg-gradient-to-br from-primary to-secondary text-on-primary shadow-md"
								: "text-outline hover:text-primary hover:bg-white/30"
						)}
					>
						<span
							className="material-symbols-outlined text-xl"
							style={
								isActive && item.filled
									? { fontVariationSettings: "'FILL' 1" }
									: undefined
							}
						>
							{item.icon}
						</span>
					</Link>
				);
			})}
		</nav>
	);
}

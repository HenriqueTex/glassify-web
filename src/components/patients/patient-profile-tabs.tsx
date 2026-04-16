"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface Tab {
	id: string;
	label: string;
	icon: string;
}

interface PatientProfileTabsProps {
	tabs: Tab[];
	children: React.ReactNode[];
	defaultTab?: string;
	/** Controlled: externally drives the active tab */
	activeTab?: string;
	/** Called when the user clicks a tab */
	onTabChange?: (id: string) => void;
	/** Which tab ids have at least one validation error */
	tabErrors?: Set<string>;
}

export function PatientProfileTabs({
	tabs,
	children,
	defaultTab,
	activeTab: controlledTab,
	onTabChange,
	tabErrors,
}: PatientProfileTabsProps) {
	const [internalTab, setInternalTab] = useState(defaultTab ?? tabs[0]?.id);

	// Sync when controlled tab changes from outside
	useEffect(() => {
		if (controlledTab !== undefined) setInternalTab(controlledTab);
	}, [controlledTab]);

	const active = controlledTab ?? internalTab;
	const activeIndex = tabs.findIndex((t) => t.id === active);

	function handleClick(id: string) {
		setInternalTab(id);
		onTabChange?.(id);
	}

	return (
		<div className="w-full space-y-4">
			{/* Tab bar */}
			<div className="glass-card rounded-2xl p-1.5 flex gap-1 w-full overflow-x-auto">
				{tabs.map((tab) => {
					const isActive  = tab.id === active;
					const hasErrors = tabErrors?.has(tab.id) ?? false;

					return (
						<button
							key={tab.id}
							id={`tab-${tab.id}`}
							type="button"
							onClick={() => handleClick(tab.id)}
							className={cn(
								"relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap",
								isActive
									? "bg-linear-to-r from-primary to-primary-container text-on-primary shadow-md"
									: hasErrors
										? "text-error hover:text-error hover:bg-error/5"
										: "text-on-surface-variant hover:text-on-surface hover:bg-white/30"
							)}
						>
							<span
								className="material-symbols-outlined text-[18px]"
								style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
							>
								{tab.icon}
							</span>
							<span>{tab.label}</span>

							{/* Error dot */}
							{hasErrors && (
								<span
									aria-label="Campos com erro"
									className={cn(
										"ml-0.5 size-2 rounded-full bg-error shrink-0",
										isActive && "bg-white/80"
									)}
								/>
							)}
						</button>
					);
				})}
			</div>

			{/* Tab content */}
			<div>
				{children[activeIndex]}
			</div>
		</div>
	);
}

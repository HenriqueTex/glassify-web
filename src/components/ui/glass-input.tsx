"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassInputProps
	extends React.InputHTMLAttributes<HTMLInputElement> {
	label?: string;
	icon?: string; // Material Symbol name
	rightElement?: React.ReactNode;
	hint?: string;
	errorMessage?: string;
}

/**
 * GlassInput — Ethereal Ledger Design System
 * Input with frosted glass surface, optional left icon and right slot.
 * Controlled via label, icon (Material Symbol), rightElement (e.g. toggle button).
 */
export const GlassInput = React.forwardRef<HTMLInputElement, GlassInputProps>(
	(
		{ label, icon, rightElement, hint, errorMessage, className, id, ...props },
		ref
	) => {
		const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

		return (
			<div className="space-y-2">
				{label && (
					<label
						htmlFor={inputId}
						className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1"
					>
						{label}
					</label>
				)}

				<div className="relative group">
					{icon && (
						<div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-outline">
							<span className="material-symbols-outlined text-xl">{icon}</span>
						</div>
					)}

					<input
						ref={ref}
						id={inputId}
						className={cn(
							"glass-input w-full py-4 rounded-2xl",
							"text-on-surface placeholder:text-outline-variant font-body",
							"focus:outline-none focus:ring-2 focus:ring-primary/20",
							"transition-all",
							icon ? "pl-12" : "pl-4",
							rightElement ? "pr-12" : "pr-4",
							errorMessage && "ring-2 ring-error/40",
							className
						)}
						{...props}
					/>

					{rightElement && (
						<div className="absolute inset-y-0 right-4 flex items-center">
							{rightElement}
						</div>
					)}
				</div>

				{hint && !errorMessage && (
					<p className="text-xs text-on-surface-variant ml-1">{hint}</p>
				)}
				{errorMessage && (
					<p className="text-xs text-error font-medium ml-1">{errorMessage}</p>
				)}
			</div>
		);
	}
);

GlassInput.displayName = "GlassInput";

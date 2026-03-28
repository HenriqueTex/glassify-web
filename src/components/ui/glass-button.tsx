"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "glass" | "social";
	fullWidth?: boolean;
	children: React.ReactNode;
}

/**
 * GlassButton — Ethereal Ledger Design System
 *
 * - `primary`: gradient fill (primary → primary-container), text white
 * - `glass`: frosted glass with primary-tinted bg, primary text  ← default for CTAs
 * - `social`: ultra-light glass for OAuth providers
 */
export const GlassButton = React.forwardRef<
	HTMLButtonElement,
	GlassButtonProps
>(({ variant = "glass", fullWidth = false, className, children, ...props }, ref) => {
	return (
		<button
			ref={ref}
			className={cn(
				"inline-flex items-center justify-center gap-2 font-headline font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50",
				variant === "primary" && [
					"rounded-full py-4 px-8 text-on-primary shadow-lg",
					"bg-gradient-to-r from-primary to-primary-container",
					"hover:scale-[1.02] active:scale-[0.98]",
					"hover:shadow-[0_0_30px_rgba(74,75,215,0.3)]",
				],
				variant === "glass" && [
					"glass-button rounded-full py-4 px-8",
					"text-primary",
				],
				variant === "social" && [
					"glass-social rounded-2xl py-3 px-4",
				],
				fullWidth && "w-full",
				className
			)}
			{...props}
		>
			{children}
		</button>
	);
});

GlassButton.displayName = "GlassButton";

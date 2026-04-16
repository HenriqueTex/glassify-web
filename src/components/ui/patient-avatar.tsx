import { cn } from "@/lib/utils";

interface PatientAvatarProps {
	name: string;
	src?: string;
	size?: "sm" | "md" | "lg";
	className?: string;
}

/**
 * PatientAvatar — Ethereal Ledger Design System
 * Avatar with graceful fallback to initials when no image src is given.
 */
export function PatientAvatar({
	name,
	src,
	size = "md",
	className,
}: PatientAvatarProps) {
	const initials = name
		.split(" ")
		.map((n) => n[0])
		.slice(0, 2)
		.join("")
		.toUpperCase();

	const sizeClass =
		size === "sm" ? "w-8 h-8 text-xs"
		: size === "lg" ? "w-16 h-16 text-xl"
		: "w-10 h-10 text-sm";

	if (src) {
		return (
			// eslint-disable-next-line @next/next/no-img-element
			<img
				src={src}
				alt={name}
				className={cn("rounded-full object-cover", sizeClass, className)}
			/>
		);
	}

	return (
		<div
			className={cn(
				"rounded-full bg-surface-container-highest flex items-center justify-center font-bold text-primary",
				sizeClass,
				className
			)}
			aria-label={name}
		>
			{initials}
		</div>
	);
}

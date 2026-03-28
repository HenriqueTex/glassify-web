import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("bg-white/30 animate-pulse rounded-full", className)}
			{...props}
		/>
	);
}

export { Skeleton };

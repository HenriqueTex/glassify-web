import type { Column } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface DataTableColumnHeaderProps<TData, TValue> {
	column: Column<TData, TValue>;
	title: string;
	className?: string;
}

export function DataTableColumnHeader<TData, TValue>({
	column,
	title,
	className,
}: DataTableColumnHeaderProps<TData, TValue>) {
	if (!column.getCanSort()) {
		return <span className={cn("text-xs font-bold uppercase tracking-wider text-on-surface-variant", className)}>{title}</span>;
	}

	return (
		<button
			onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
			className={cn(
				"flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-on-surface-variant",
				"hover:text-on-surface transition-colors",
				className
			)}
		>
			{title}
			{column.getIsSorted() === "desc" ? (
				<ArrowDown className="size-3" />
			) : column.getIsSorted() === "asc" ? (
				<ArrowUp className="size-3" />
			) : (
				<ArrowUpDown className="size-3 opacity-50" />
			)}
		</button>
	);
}

import type { Table } from "@tanstack/react-table";
import {
	ChevronFirst,
	ChevronLast,
	ChevronLeft,
	ChevronRight,
} from "lucide-react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import type { RequestData, MetaPagination } from "./data-table";

interface DataTablePaginationProps<TData> {
	meta: MetaPagination;
	table: Table<TData>;
	getData: (requestData: RequestData) => void;
}

function NavButton({
	onClick,
	disabled,
	children,
	label,
}: {
	onClick: () => void;
	disabled: boolean;
	children: React.ReactNode;
	label: string;
}) {
	return (
		<button
			onClick={onClick}
			disabled={disabled}
			aria-label={label}
			className="flex size-8 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-white/30 hover:text-on-surface disabled:pointer-events-none disabled:opacity-30"
		>
			{children}
		</button>
	);
}

export default function DataTablePagination<TData>({
	meta,
	table,
	getData,
}: DataTablePaginationProps<TData>) {
	return (
		<div className="flex items-center justify-between px-2 py-3">
			<p className="hidden text-xs text-on-surface-variant lg:block">
				Exibindo <span className="font-semibold text-on-surface">{table.getRowModel().rows.length}</span> de{" "}
				<span className="font-semibold text-on-surface">{meta.total}</span> registro(s)
			</p>

			<div className="flex items-center gap-6 ml-auto">
				<div className="hidden items-center gap-2 lg:flex">
					<span className="text-xs text-on-surface-variant font-medium">Linhas por página</span>
					<Select
						value={`${table.getState().pagination.pageSize}`}
						onValueChange={(value) => {
							const newPageSize = Number(value);
							table.setPageSize(newPageSize);
							table.setPageIndex(0);
							getData({ page: 0, perPage: newPageSize });
						}}
					>
						<SelectTrigger className="h-8 w-16 text-xs">
							<SelectValue />
						</SelectTrigger>
						<SelectContent side="top">
							{[10, 20, 30, 40, 50].map((size) => (
								<SelectItem key={size} value={`${size}`}>
									{size}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				<span className="text-xs font-medium text-on-surface-variant">
					Página{" "}
					<span className="font-bold text-on-surface">
						{table.getState().pagination.pageIndex + 1}
					</span>{" "}
					de{" "}
					<span className="font-bold text-on-surface">{table.getPageCount()}</span>
				</span>

				<div className="flex items-center gap-1">
					<NavButton
						onClick={() => { table.setPageIndex(0); getData({ page: 0 }); }}
						disabled={!table.getCanPreviousPage()}
						label="Primeira página"
					>
						<ChevronFirst className="size-4" />
					</NavButton>
					<NavButton
						onClick={() => { getData({ page: table.getState().pagination.pageIndex - 1 }); table.previousPage(); }}
						disabled={!table.getCanPreviousPage()}
						label="Página anterior"
					>
						<ChevronLeft className="size-4" />
					</NavButton>
					<NavButton
						onClick={() => { getData({ page: table.getState().pagination.pageIndex + 1 }); table.nextPage(); }}
						disabled={!table.getCanNextPage()}
						label="Próxima página"
					>
						<ChevronRight className="size-4" />
					</NavButton>
					<NavButton
						onClick={() => { const last = table.getPageCount() - 1; getData({ page: last }); table.setPageIndex(last); }}
						disabled={!table.getCanNextPage()}
						label="Última página"
					>
						<ChevronLast className="size-4" />
					</NavButton>
				</div>
			</div>
		</div>
	);
}

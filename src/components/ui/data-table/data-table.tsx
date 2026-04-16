"use client";

import {
	flexRender,
	getCoreRowModel,
	useReactTable,
	type ColumnDef,
	type PaginationState,
	type SortingState,
	type VisibilityState,
} from "@tanstack/react-table";
import { Fragment, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { LayoutIcon, RefreshCcw } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";
import type { z } from "zod";
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { DataTableColumnHeader } from "./data-table-column-header";
import { DataTableFilter } from "./data-table-filter";
import DataTablePagination from "./data-table-pagination";

export interface MetaPagination {
	total: number;
	perPage: number;
	currentPage: number;
	lastPage: number;
	firstPage: number;
	firstPageUrl: string;
	lastPageUrl: string;
	nextPageUrl: string | null;
	previousPageUrl: string | null;
}

interface PaginatedResponse<TData> {
	data: TData[];
	meta: MetaPagination;
}

export type RequestData = {
	formData?: Record<string, any>;
	page?: number;
	perPage?: number;
	sortColumn?: string;
	sortBy?: "asc" | "desc";
};

interface DataTableProps<TData, TValue> {
	/**
	 * Async function responsible for fetching data.
	 * Receives the current request params and must return { data, meta }.
	 */
	fetcher: (params: RequestData) => Promise<PaginatedResponse<TData>>;
	columns: ColumnDef<TData, TValue>[];
	/** Column id used as default sort. Defaults to "created_at". */
	defaultSortColumn?: string;
	defaultPageSize?: number;
	/** Whether to fetch data on mount. */
	preload?: boolean;
	/** Optional React Hook Form instance for filter integration. */
	form?: UseFormReturn<z.infer<any>>;
	/** Filter panel component — rendered inside a popover. Requires form prop. */
	filters?: React.FC<{ form: UseFormReturn<z.infer<any>> }>;
	/** Optional action node rendered in the toolbar (e.g. a "New" button). */
	tableAction?: React.ReactNode;
}

export function DataTable<TData, TValue>({
	fetcher,
	columns,
	defaultSortColumn = "created_at",
	defaultPageSize = 10,
	preload = true,
	form,
	filters: Filters,
	tableAction,
}: DataTableProps<TData, TValue>) {
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [data, setData] = useState<PaginatedResponse<TData>>({
		data: [],
		meta: {
			total: 0,
			perPage: defaultPageSize,
			currentPage: 1,
			lastPage: 1,
			firstPage: 1,
			firstPageUrl: "",
			lastPageUrl: "",
			nextPageUrl: null,
			previousPageUrl: null,
		},
	});
	const [pagination, setPagination] = useState<PaginationState>({
		pageIndex: 0,
		pageSize: defaultPageSize,
	});
	const [sorting, setSorting] = useState<SortingState>([]);
	const [isPending, startTransition] = useTransition();
	const hasFetchedRef = useRef(false);

	async function getData(requestData: RequestData) {
		const { formData, page = pagination.pageIndex, perPage = pagination.pageSize } = requestData;
		startTransition(async () => {
			try {
				const currentSort = sorting[0];
				const sortColumn = currentSort?.id ?? defaultSortColumn;
				const sortBy = currentSort ? (currentSort.desc ? "desc" : "asc") : "asc";
				const formValues = formData ?? form?.getValues() ?? {};

				const result = await fetcher({
					formData: formValues,
					page,
					perPage,
					...(sortColumn && { sortColumn, sortBy }),
				});

				hasFetchedRef.current = true;
				setData(result);
			} catch (error) {
				console.error(error);
			}
		});
	}

	useEffect(() => {
		if (!preload) return;
		getData({});
	}, []);

	useEffect(() => {
		if (!hasFetchedRef.current) return;
		table.setPageIndex(0);
		getData({ page: 0 });
	}, [sorting]);

	const formValues = form?.watch();

	const filteredColumns = useMemo(() => {
		return columns.filter((col) => {
			const conditional = (col.meta as any)?.conditional;
			return conditional ? conditional({ form }) : true;
		});
	}, [columns, formValues]);

	const table = useReactTable({
		data: data.data,
		columns: filteredColumns,
		getCoreRowModel: getCoreRowModel(),
		manualPagination: true,
		manualSorting: true,
		pageCount: data.meta.lastPage ?? 1,
		onPaginationChange: setPagination,
		onSortingChange: setSorting,
		onColumnVisibilityChange: setColumnVisibility,
		state: { pagination, columnVisibility, sorting },
	});

	const renderSkeletonRows = () => (
		<Fragment>
			{Array.from({ length: defaultPageSize }).map((_, i) => (
				<TableRow key={i}>
					{table.getVisibleLeafColumns().map((col) => (
						<TableCell key={col.id}>
							<Skeleton className="h-4 w-24" />
						</TableCell>
					))}
				</TableRow>
			))}
		</Fragment>
	);

	return (
		<div className="w-full space-y-3">
			{/* ── Toolbar ─────────────────────────────────────────── */}
			<div className="flex items-center justify-end gap-2">
				{tableAction && <div className="mr-auto">{tableAction}</div>}

				{/* Column visibility toggle */}
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<button className="flex h-8 items-center gap-2 rounded-xl px-3 text-xs font-semibold text-on-surface-variant transition-colors hover:bg-white/30 hover:text-on-surface border border-white/30">
							<LayoutIcon className="size-3.5" />
							Colunas
						</button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						{table
							.getAllColumns()
							.filter((col) => col.getCanHide())
							.map((col) => (
								<DropdownMenuCheckboxItem
									key={col.id}
									className="capitalize"
									checked={col.getIsVisible()}
									onCheckedChange={(value) => col.toggleVisibility(!!value)}
								>
									{typeof col.columnDef.header === "string" ? col.columnDef.header : col.id}
								</DropdownMenuCheckboxItem>
							))}
					</DropdownMenuContent>
				</DropdownMenu>

				{/* Filters or refresh */}
				{form && Filters ? (
					<DataTableFilter
						filters={Filters}
						form={form}
						getData={getData}
						table={table}
						isPending={isPending}
					/>
				) : (
					<button
						onClick={() => getData({})}
						aria-label="Recarregar dados"
						className="flex h-8 items-center gap-2 rounded-xl px-3 text-xs font-semibold text-on-surface-variant transition-colors hover:bg-white/30 hover:text-on-surface border border-white/30"
					>
						<RefreshCcw className="size-3.5" />
					</button>
				)}
			</div>

			{/* ── Table ───────────────────────────────────────────── */}
			<div className="glass-card fine-grain rounded-lg overflow-hidden">
				<Table>
					<TableHeader>
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id} className="hover:bg-transparent">
								{headerGroup.headers.map((header) => (
									<TableHead key={header.id}>
										{header.isPlaceholder ? null : (header.column.getCanSort() ? (
											<DataTableColumnHeader
												column={header.column}
												title={
													typeof header.column.columnDef.header === "string"
														? header.column.columnDef.header
														: header.column.id
												}
											/>
										) : (
											flexRender(header.column.columnDef.header, header.getContext())
										))}
									</TableHead>
								))}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{isPending ? (
							renderSkeletonRows()
						) : table.getRowModel().rows.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
									{row.getVisibleCells().map((cell) => (
										<TableCell key={cell.id}>
											{flexRender(cell.column.columnDef.cell, cell.getContext())}
										</TableCell>
									))}
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={filteredColumns.length}
									className="h-32 text-center text-on-surface-variant"
								>
									{preload ? "Nenhum resultado encontrado." : "Pesquise usando os filtros acima."}
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</div>

			{/* ── Pagination ──────────────────────────────────────── */}
			<DataTablePagination table={table} meta={data.meta} getData={getData} />
		</div>
	);
}

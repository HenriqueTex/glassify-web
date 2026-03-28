"use client";

import type { Table } from "@tanstack/react-table";
import { EraserIcon, Loader2Icon, ListFilter, SearchIcon } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";
import type { z } from "zod";
import { Form } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { RequestData } from "./data-table";

interface DataTableFilterProps<TData> {
	filters: React.FC<{ form: UseFormReturn<z.infer<any>> }>;
	form: UseFormReturn<z.infer<any>>;
	getData: (requestData: RequestData) => void;
	table: Table<TData>;
	isPending: boolean;
}

export function DataTableFilter<TData>({
	filters: Filters,
	form,
	getData,
	table,
	isPending,
}: DataTableFilterProps<TData>) {
	const onSubmit = (data: any) => {
		table.setPageIndex(0);
		getData({ formData: data, page: 0 });
	};

	return (
		<Popover>
			<PopoverTrigger asChild>
				<button className="flex h-8 items-center gap-2 rounded-xl px-3 text-xs font-semibold text-on-surface-variant transition-colors hover:bg-white/30 hover:text-on-surface border border-white/30">
					<ListFilter className="size-3.5" />
					Filtros
				</button>
			</PopoverTrigger>
			<PopoverContent align="end" className="w-[400px] p-0">
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)}>
						<div className="p-4 space-y-3">
							<Filters form={form} />
						</div>
						<div className="flex justify-end border-t border-white/20 p-3 gap-2">
							<button
								type="button"
								onClick={() => { form.reset(); form.handleSubmit(onSubmit)(); }}
								className="flex h-8 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-on-surface-variant transition-colors hover:bg-white/30"
							>
								<EraserIcon className="size-3.5" />
								Limpar
							</button>
							<button
								type="submit"
								disabled={isPending}
								className="flex h-8 items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-secondary px-4 text-xs font-semibold text-on-primary transition-opacity disabled:opacity-70"
							>
								{isPending ? (
									<Loader2Icon className="size-3.5 animate-spin" />
								) : (
									<SearchIcon className="size-3.5" />
								)}
								Pesquisar
							</button>
						</div>
					</form>
				</Form>
			</PopoverContent>
		</Popover>
	);
}

"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// ── Types ──────────────────────────────────────────────────────────────────

type ToothCondition =
	| "healthy"
	| "cavity"
	| "restored"
	| "extracted"
	| "crown"
	| "root-canal"
	| "implant"
	| "selected";

interface ToothData {
	number: number;    // FDI notation
	condition: ToothCondition;
	notes?: string;
}

const CONDITION_COLORS: Record<ToothCondition, string> = {
	healthy: "fill-white stroke-outline-variant",
	cavity: "fill-error/30 stroke-error",
	restored: "fill-primary/20 stroke-primary",
	extracted: "fill-surface-dim stroke-outline-variant opacity-40",
	crown: "fill-secondary/20 stroke-secondary",
	"root-canal": "fill-tertiary/20 stroke-tertiary",
	implant: "fill-emerald-100 stroke-emerald-500",
	selected: "fill-primary/40 stroke-primary",
};

const CONDITION_LABELS: Record<ToothCondition, string> = {
	healthy: "Saudável",
	cavity: "Cárie",
	restored: "Restaurado",
	extracted: "Extraído",
	crown: "Coroa",
	"root-canal": "Canal",
	implant: "Implante",
	selected: "Selecionado",
};

// FDI layout: upper right → upper left, lower left → lower right
const UPPER_RIGHT = [18, 17, 16, 15, 14, 13, 12, 11];
const UPPER_LEFT  = [21, 22, 23, 24, 25, 26, 27, 28];
const LOWER_LEFT  = [31, 32, 33, 34, 35, 36, 37, 38];
const LOWER_RIGHT = [41, 42, 43, 44, 45, 46, 47, 48];

// ── Default data (all healthy) ─────────────────────────────────────────────

function buildDefaultTeeth(): ToothData[] {
	const allNumbers = [...UPPER_RIGHT, ...UPPER_LEFT, ...LOWER_LEFT, ...LOWER_RIGHT];
	return allNumbers.map((n) => ({ number: n, condition: "healthy" as ToothCondition }));
}

// ── Tooth SVG ──────────────────────────────────────────────────────────────

function ToothSVG({
	tooth,
	isSelected,
	onClick,
}: {
	tooth: ToothData;
	isSelected: boolean;
	onClick: () => void;
}) {
	const condition = isSelected ? "selected" : tooth.condition;
	const colorClass = CONDITION_COLORS[condition];
	const isMolar = [8, 7, 6].some((d) => tooth.number % 10 === d);
	const isPremolar = [5, 4].some((d) => tooth.number % 10 === d);

	return (
		<button
			id={`tooth-${tooth.number}`}
			onClick={onClick}
			title={`Dente ${tooth.number} — ${CONDITION_LABELS[condition]}`}
			className="flex flex-col items-center gap-0.5 group"
		>
			<svg
				width={isMolar ? 28 : isPremolar ? 24 : 20}
				height={isMolar ? 32 : isPremolar ? 28 : 26}
				viewBox="0 0 28 32"
				className="transition-all duration-150 group-hover:scale-110"
			>
				{/* Tooth body */}
				<rect
					x="3" y="4" rx="4" ry="4"
					width={isMolar ? 22 : isPremolar ? 18 : 14}
					height={isMolar ? 20 : isPremolar ? 18 : 16}
					className={cn("stroke-[1.5] transition-all duration-150", colorClass)}
				/>
				{/* Root(s) */}
				{isMolar ? (
					<>
						<rect x="6" y="22" width="5" height="7" rx="2" className={cn("stroke-[1.5]", colorClass)} />
						<rect x="14" y="22" width="5" height="7" rx="2" className={cn("stroke-[1.5]", colorClass)} />
					</>
				) : (
					<rect x="9" y="22" width="6" height="8" rx="2" className={cn("stroke-[1.5]", colorClass)} />
				)}
			</svg>
			<span className="text-[9px] font-bold text-on-surface-variant group-hover:text-primary transition-colors">
				{tooth.number}
			</span>
		</button>
	);
}

// ── Legend ─────────────────────────────────────────────────────────────────

const LEGEND_ITEMS: Array<{ condition: ToothCondition; label: string }> = [
	{ condition: "healthy", label: "Saudável" },
	{ condition: "cavity", label: "Cárie" },
	{ condition: "restored", label: "Restaurado" },
	{ condition: "root-canal", label: "Canal" },
	{ condition: "crown", label: "Coroa" },
	{ condition: "extracted", label: "Extraído" },
	{ condition: "implant", label: "Implante" },
];

// ── Main Component ─────────────────────────────────────────────────────────

interface OdontogramProps {
	initialTeeth?: ToothData[];
	readOnly?: boolean;
}

export function Odontogram({ initialTeeth, readOnly = false }: OdontogramProps) {
	const [teeth, setTeeth] = useState<ToothData[]>(initialTeeth ?? buildDefaultTeeth());
	const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
	const [paintMode, setPaintMode] = useState<ToothCondition>("cavity");

	function getTooth(number: number): ToothData {
		return teeth.find((t) => t.number === number) ?? { number, condition: "healthy" };
	}

	function handleToothClick(number: number) {
		if (readOnly) {
			setSelectedTooth((prev) => (prev === number ? null : number));
			return;
		}
		setTeeth((prev) =>
			prev.map((t) =>
				t.number === number ? { ...t, condition: t.condition === paintMode ? "healthy" : paintMode } : t
			)
		);
	}

	function renderRow(numbers: number[], label: string) {
		return (
			<div className="flex flex-col items-center gap-1">
				<span className="text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">{label}</span>
				<div className="flex gap-0.5">
					{numbers.map((n) => (
						<ToothSVG
							key={n}
							tooth={getTooth(n)}
							isSelected={selectedTooth === n && readOnly}
							onClick={() => handleToothClick(n)}
						/>
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			{/* Paint mode selector */}
			{!readOnly && (
				<div className="flex flex-wrap gap-2 items-center">
					<span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Marcação:</span>
					{LEGEND_ITEMS.filter((l) => l.condition !== "healthy").map(({ condition, label }) => (
						<button
							key={condition}
							id={`paint-${condition}`}
							onClick={() => setPaintMode(condition)}
							className={cn(
								"flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border transition-all",
								paintMode === condition
									? "border-primary bg-primary/10 text-primary"
									: "border-outline-variant bg-white/30 text-on-surface-variant hover:bg-white/50"
							)}
						>
							<span
								className="inline-block size-2.5 rounded-full border"
								style={{
									background: CONDITION_COLORS[condition].includes("error")
										? "rgb(var(--error) / 0.3)"
										: CONDITION_COLORS[condition].includes("primary")
										? "rgb(var(--primary) / 0.2)"
										: CONDITION_COLORS[condition].includes("secondary")
										? "rgb(var(--secondary) / 0.2)"
										: CONDITION_COLORS[condition].includes("tertiary")
										? "rgb(var(--tertiary) / 0.2)"
										: "#d4f4e2",
								}}
							/>
							{label}
						</button>
					))}
				</div>
			)}

			{/* Odontogram grid */}
			<div className="overflow-x-auto">
				<div className="min-w-[600px] space-y-1">
					{/* Upper arch */}
					<div className="flex justify-center gap-6">
						{renderRow([...UPPER_RIGHT].reverse(), "Superior Dir.")}
						<div className="w-px bg-outline-variant/30 self-stretch" />
						{renderRow(UPPER_LEFT, "Superior Esq.")}
					</div>

					{/* Midline */}
					<div className="flex items-center gap-2 px-4 py-1">
						<div className="flex-1 h-px bg-outline-variant/30" />
						<span className="text-[9px] font-bold uppercase tracking-widest text-on-surface-variant px-2">
							Linha Mediana
						</span>
						<div className="flex-1 h-px bg-outline-variant/30" />
					</div>

					{/* Lower arch */}
					<div className="flex justify-center gap-6">
						{renderRow([...LOWER_RIGHT].reverse(), "Inferior Dir.")}
						<div className="w-px bg-outline-variant/30 self-stretch" />
						{renderRow(LOWER_LEFT, "Inferior Esq.")}
					</div>
				</div>
			</div>

			{/* Legend */}
			<div className="flex flex-wrap gap-3 pt-2 border-t border-white/20">
				{LEGEND_ITEMS.map(({ condition, label }) => (
					<div key={condition} className="flex items-center gap-1.5">
						<svg width="14" height="14" viewBox="0 0 14 14">
							<rect x="1" y="1" width="12" height="12" rx="3" className={cn("stroke-[1.5]", CONDITION_COLORS[condition])} />
						</svg>
						<span className="text-xs text-on-surface-variant">{label}</span>
					</div>
				))}
			</div>
		</div>
	);
}

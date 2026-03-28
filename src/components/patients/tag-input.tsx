"use client";

import { useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TagInputProps {
	value: string[];
	onChange: (tags: string[]) => void;
	placeholder?: string;
	label?: string;
	className?: string;
}

export function TagInput({ value, onChange, placeholder, label, className }: TagInputProps) {
	const [input, setInput] = useState("");

	function addTag() {
		const tag = input.trim();
		if (tag && !value.includes(tag)) {
			onChange([...value, tag]);
		}
		setInput("");
	}

	function removeTag(tag: string) {
		onChange(value.filter((t) => t !== tag));
	}

	function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
		if (e.key === "Enter" || e.key === ",") {
			e.preventDefault();
			addTag();
		}
		if (e.key === "Backspace" && !input && value.length > 0) {
			onChange(value.slice(0, -1));
		}
	}

	return (
		<div className={cn("space-y-2", className)}>
			{label && (
				<label className="block text-xs font-label font-bold uppercase tracking-widest text-on-surface-variant ml-1">
					{label}
				</label>
			)}
			<div className="glass-input min-h-[52px] rounded-2xl px-4 py-2 flex flex-wrap gap-2 items-center focus-within:ring-2 focus-within:ring-primary/20">
				{value.map((tag) => (
					<span
						key={tag}
						className="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-semibold"
					>
						{tag}
						<button
							type="button"
							onClick={() => removeTag(tag)}
							className="hover:text-error transition-colors"
						>
							<X className="size-3" />
						</button>
					</span>
				))}
				<input
					value={input}
					onChange={(e) => setInput(e.target.value)}
					onKeyDown={onKeyDown}
					onBlur={addTag}
					placeholder={value.length === 0 ? placeholder : ""}
					className="flex-1 min-w-[120px] bg-transparent text-sm text-on-surface placeholder:text-outline-variant outline-none"
				/>
			</div>
			<p className="text-xs text-on-surface-variant ml-1">Pressione Enter ou vírgula para adicionar</p>
		</div>
	);
}

"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface ClinicalTimerProps {
	startedAt: string;  // ISO datetime
	isPaused: boolean;
	pausedDuration: number; // accumulated paused seconds
}

export function ClinicalTimer({ startedAt, isPaused, pausedDuration }: ClinicalTimerProps) {
	const [elapsed, setElapsed] = useState(0);
	const pauseStartRef = useRef<number | null>(null);

	const computeElapsed = useCallback(() => {
		const start = new Date(startedAt).getTime();
		const now   = Date.now();
		const rawSeconds = Math.floor((now - start) / 1000);
		return Math.max(0, rawSeconds - pausedDuration);
	}, [startedAt, pausedDuration]);

	useEffect(() => {
		if (isPaused) {
			pauseStartRef.current = Date.now();
			return;
		}
		pauseStartRef.current = null;

		// Update every second
		setElapsed(computeElapsed());
		const id = setInterval(() => setElapsed(computeElapsed()), 1000);
		return () => clearInterval(id);
	}, [isPaused, computeElapsed]);

	const hours   = Math.floor(elapsed / 3600);
	const minutes = Math.floor((elapsed % 3600) / 60);
	const seconds = elapsed % 60;
	const pad = (n: number) => n.toString().padStart(2, "0");

	return (
		<div className="flex items-center gap-2">
			{/* Pulsing dot */}
			<span
				className={`size-2.5 rounded-full shrink-0 ${
					isPaused ? "bg-amber-500" : "bg-emerald-500 animate-pulse"
				}`}
			/>

			{/* Time */}
			<span
				className="font-mono text-2xl font-extrabold tabular-nums"
				style={{ color: isPaused ? "#d97706" : "var(--on-surface)" }}
			>
				{pad(hours)}:{pad(minutes)}:{pad(seconds)}
			</span>

			{/* Label */}
			<span
				className="text-xs font-bold uppercase tracking-widest"
				style={{ color: isPaused ? "#d97706" : "var(--on-surface-variant)" }}
			>
				{isPaused ? "Pausado" : "Em atendimento"}
			</span>
		</div>
	);
}

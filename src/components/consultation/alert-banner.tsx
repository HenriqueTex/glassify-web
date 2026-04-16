"use client";

import type { Patient } from "@/lib/types/patient";

interface AlertBannerProps {
	patient: Patient;
}

export function AlertBanner({ patient }: AlertBannerProps) {
	const alerts: { icon: string; label: string; severity: "critical" | "warning" }[] = [];

	if (patient.allergies.length > 0) {
		alerts.push({
			icon: "emergency",
			label: `Alergias: ${patient.allergies.join(", ")}`,
			severity: "critical",
		});
	}

	if (patient.isPregnant) {
		alerts.push({
			icon: "pregnant_woman",
			label: "Paciente Gestante — atenção a medicamentos e radiografias",
			severity: "warning",
		});
	}

	if (patient.conditions.length > 0) {
		alerts.push({
			icon: "cardiology",
			label: `Condições sistêmicas: ${patient.conditions.join(", ")}`,
			severity: "warning",
		});
	}

	if (patient.medications) {
		alerts.push({
			icon: "medication",
			label: `Medicamentos: ${patient.medications}`,
			severity: "warning",
		});
	}

	if (alerts.length === 0) return null;

	return (
		<div className="space-y-2">
			{alerts.map((alert, i) => (
				<div
					key={i}
					className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
					style={{
						background: alert.severity === "critical"
							? "rgba(172, 49, 73, 0.12)"
							: "rgba(245, 158, 11, 0.10)",
						border: `1px solid ${
							alert.severity === "critical"
								? "rgba(172, 49, 73, 0.3)"
								: "rgba(245, 158, 11, 0.3)"
						}`,
					}}
				>
					<span
						className="material-symbols-outlined text-lg shrink-0"
						style={{
							color: alert.severity === "critical" ? "#ac3149" : "#d97706",
							fontVariationSettings: "'FILL' 1",
						}}
					>
						{alert.icon}
					</span>
					<p
						className="text-sm font-bold flex-1"
						style={{
							color: alert.severity === "critical" ? "#ac3149" : "#92400e",
						}}
					>
						{alert.label}
					</p>
				</div>
			))}
		</div>
	);
}

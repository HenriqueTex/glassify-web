"use client";

import { useState, useRef, useEffect } from "react";
import { GlassButton } from "@/components/ui/glass-button";

interface CancelModalProps {
	patientName: string;
	treatment: string;
	onConfirm: (type: "cancelled" | "no-show", by: "patient" | "dentist" | null, reason: string) => void;
	onClose: () => void;
}

type CancelOption = "patient-cancel" | "dentist-cancel" | "no-show";

const OPTIONS: { value: CancelOption; label: string; description: string; icon: string }[] = [
	{
		value: "patient-cancel",
		label: "Cancelado pelo Paciente",
		description: "Paciente avisou que não poderá comparecer",
		icon: "person_off",
	},
	{
		value: "dentist-cancel",
		label: "Cancelado pelo Dentista",
		description: "Indisponibilidade do profissional ou equipe",
		icon: "medical_services",
	},
	{
		value: "no-show",
		label: "Paciente Não Compareceu",
		description: "Paciente faltou sem aviso prévio",
		icon: "event_busy",
	},
];

export function CancelModal({ patientName, treatment, onConfirm, onClose }: CancelModalProps) {
	const [selected, setSelected]   = useState<CancelOption | null>(null);
	const [reason, setReason]       = useState("");
	const overlayRef                = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);

	useEffect(() => {
		document.body.style.overflow = "hidden";
		return () => { document.body.style.overflow = ""; };
	}, []);

	function handleConfirm() {
		if (!selected) return;

		if (selected === "no-show") {
			onConfirm("no-show", null, reason);
		} else if (selected === "patient-cancel") {
			onConfirm("cancelled", "patient", reason);
		} else {
			onConfirm("cancelled", "dentist", reason);
		}
	}

	return (
		<div
			ref={overlayRef}
			className="fixed inset-0 z-[100] flex items-center justify-center p-4"
			style={{ background: "rgba(15,20,30,0.5)", backdropFilter: "blur(6px)" }}
			onMouseDown={(e) => { if (e.target === overlayRef.current) onClose(); }}
		>
			<div
				className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
				style={{
					background: "rgba(255,255,255,0.6)",
					backdropFilter: "blur(40px)",
					WebkitBackdropFilter: "blur(40px)",
					border: "1px solid rgba(255,255,255,0.6)",
				}}
			>
				{/* Header */}
				<div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-white/30">
					<div>
						<h2 className="text-lg font-extrabold text-on-surface font-headline flex items-center gap-2">
							<span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>
								event_busy
							</span>
							Cancelar Atendimento
						</h2>
						<p className="text-xs text-on-surface-variant mt-1">
							{patientName} — {treatment}
						</p>
					</div>
					<button onClick={onClose} className="size-8 rounded-xl flex items-center justify-center hover:bg-black/10 transition-colors">
						<span className="material-symbols-outlined text-lg text-on-surface-variant">close</span>
					</button>
				</div>

				{/* Options */}
				<div className="px-6 py-4 space-y-3">
					<p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
						Motivo
					</p>

					{OPTIONS.map((opt) => (
						<label
							key={opt.value}
							className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all border ${
								selected === opt.value
									? "bg-error/8 border-error/30"
									: "bg-white/40 border-white/30 hover:bg-white/60"
							}`}
						>
							<input
								type="radio"
								name="cancel-type"
								value={opt.value}
								checked={selected === opt.value}
								onChange={() => setSelected(opt.value)}
								className="sr-only"
							/>
							<span
								className={`material-symbols-outlined text-lg mt-0.5 ${
									selected === opt.value ? "text-error" : "text-on-surface-variant"
								}`}
							>
								{opt.icon}
							</span>
							<div>
								<p className={`text-sm font-bold ${
									selected === opt.value ? "text-error" : "text-on-surface"
								}`}>
									{opt.label}
								</p>
								<p className="text-xs text-on-surface-variant">{opt.description}</p>
							</div>
							{/* Radio indicator */}
							<span className="ml-auto shrink-0 mt-1">
								<span
									className={`block size-4 rounded-full border-2 transition-all ${
										selected === opt.value
											? "border-error bg-error"
											: "border-outline-variant"
									}`}
								>
									{selected === opt.value && (
										<span className="block size-1.5 rounded-full bg-white mx-auto mt-[3px]" />
									)}
								</span>
							</span>
						</label>
					))}

					{/* Reason text field */}
					<div className="flex flex-col gap-1.5 pt-1">
						<label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
							Observação (opcional)
						</label>
						<textarea
							value={reason}
							onChange={(e) => setReason(e.target.value)}
							placeholder="Ex: Paciente ligou 30min antes informando mal-estar..."
							rows={2}
							className="w-full bg-white/50 border border-white/40 rounded-xl px-3 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary/50 outline-none transition-all resize-none"
						/>
					</div>
				</div>

				{/* Actions */}
				<div className="flex gap-3 px-6 pb-6 pt-2">
					<button
						type="button"
						onClick={onClose}
						className="flex-1 py-2.5 rounded-xl text-sm font-bold text-on-surface-variant bg-white/40 border border-white/50 hover:bg-white/60 transition-all"
					>
						Voltar
					</button>
					<GlassButton
						onClick={handleConfirm}
						disabled={!selected}
						variant="primary"
						className="flex-1 justify-center py-2.5 !bg-error/90 hover:!bg-error disabled:opacity-40"
					>
						<span className="material-symbols-outlined text-base">cancel</span>
						Confirmar Cancelamento
					</GlassButton>
				</div>
			</div>
		</div>
	);
}

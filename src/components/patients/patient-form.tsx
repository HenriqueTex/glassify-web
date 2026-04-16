"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import Link from "next/link";
import { GlassButton } from "@/components/ui/glass-button";
import { PatientProfileTabs } from "@/components/patients/patient-profile-tabs";
import { patientSchema, type PatientFormData } from "@/lib/schemas/patient.schema";
import { SectionPersonal } from "./patient-form/section-personal";
import { SectionContact } from "./patient-form/section-contact";
import { SectionAddress } from "./patient-form/section-address";
import { SectionHealth } from "./patient-form/section-health";
import { SectionInsurance } from "./patient-form/section-insurance";
import { SectionEmergency } from "./patient-form/section-emergency";
import { SectionDental } from "./patient-form/section-dental";

// ── Constants ────────────────────────────────────────────────────────────────

const TABS = [
	{ id: "basic",    label: "Dados Básicos",  icon: "person"    },
	{ id: "address",  label: "Endereço",        icon: "home_pin"  },
	{ id: "health",   label: "Saúde",           icon: "favorite"  },
	{ id: "dental",   label: "Odontológico",    icon: "dentistry" },
];

/**
 * Maps each form field name to its containing tab id.
 * Used to highlight tabs with errors and auto-navigate on submit failure.
 */
const FIELD_TAB: Record<string, string> = {
	// Tab: basic — Pessoal + Contato
	name: "basic", cpf: "basic", rg: "basic", dateOfBirth: "basic",
	gender: "basic", avatarUrl: "basic", status: "basic", bloodType: "basic",
	phone: "basic", phoneAlt: "basic", email: "basic", preferredContact: "basic",

	// Tab: address
	zipCode: "address", street: "address", number: "address",
	complement: "address", neighborhood: "address", city: "address", state: "address",

	// Tab: health — Saúde + Convênio
	allergies: "health", conditions: "health", medications: "health",
	isSmoker: "health", isPregnant: "health",
	hasInsurance: "health", insurancePlan: "health",
	insuranceCardNumber: "health", insuranceValidity: "health",

	// Tab: basic — also Emergency contact (lives alongside Contact section)
	emergencyName: "basic", emergencyRelationship: "basic", emergencyPhone: "basic",

	// Tab: dental
	chiefComplaint: "dental", lastVisitDate: "dental",
	previousDentist: "dental", dentalNotes: "dental", observations: "dental",
};

/** Priority order for auto-focus on the first errored field per tab */
const FIELD_ORDER: (keyof PatientFormData)[] = [
	// basic
	"name", "cpf", "rg", "dateOfBirth", "gender", "avatarUrl", "status", "bloodType",
	"phone", "phoneAlt", "email", "preferredContact",
	// address
	"zipCode", "street", "number", "complement", "neighborhood", "city", "state",
	// health
	"allergies", "conditions", "medications", "isSmoker", "isPregnant",
	"hasInsurance", "insurancePlan", "insuranceCardNumber", "insuranceValidity",
	"emergencyName", "emergencyRelationship", "emergencyPhone",
	// dental
	"chiefComplaint", "lastVisitDate", "previousDentist", "dentalNotes", "observations",
];

// ── Component ────────────────────────────────────────────────────────────────

interface PatientFormProps {
	defaultValues?: Partial<PatientFormData>;
	onSubmit: (data: PatientFormData) => Promise<void> | void;
	mode: "create" | "edit";
}

export function PatientForm({ defaultValues, onSubmit, mode }: PatientFormProps) {
	const [activeTab, setActiveTab] = useState(TABS[0].id);

	const form = useForm<PatientFormData>({
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		resolver: zodResolver(patientSchema) as any,
		defaultValues: {
			status: "active",
			preferredContact: "whatsapp",
			allergies: [],
			conditions: [],
			medications: "",
			isSmoker: false,
			hasInsurance: false,
			...defaultValues,
		},
	});

	const { handleSubmit, formState: { isSubmitting, isDirty, errors } } = form;

	// Compute which tabs have at least one error
	const tabErrors = new Set(
		Object.keys(errors).map((field) => FIELD_TAB[field]).filter(Boolean)
	);

	/**
	 * On validation failure: navigate to the tab containing the first error
	 * and focus that field.
	 */
	const handleInvalid = useCallback(() => {
		// Find the first field (by FIELD_ORDER) that has an error
		const firstErrorField = FIELD_ORDER.find((f) => f in errors);
		if (!firstErrorField) return;

		const targetTab = FIELD_TAB[firstErrorField];
		if (targetTab) setActiveTab(targetTab);

		// After React re-renders the correct tab, focus the field
		setTimeout(() => {
			try {
				form.setFocus(firstErrorField);
			} catch {
				// Field may not be focusable (e.g. checkboxes); gracefully ignore
			}
		}, 80);
	}, [errors, form]);

	async function submit(data: PatientFormData) {
		await onSubmit(data);
	}

	return (
		<form
			onSubmit={handleSubmit(submit, handleInvalid)}
			className="w-full max-w-4xl space-y-4"
		>
			{/* ── Header ──────────────────────────────────────────── */}
			<div className="flex items-center justify-between mb-2">
				<div className="flex items-center gap-3">
					<Link
						href="/patients"
						className="flex items-center justify-center size-9 rounded-xl text-on-surface-variant hover:bg-white/30 transition-colors"
					>
						<span className="material-symbols-outlined text-xl">arrow_back</span>
					</Link>
					<div>
						<p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
							Pacientes
						</p>
						<h1 className="text-2xl font-extrabold text-on-surface font-headline">
							{mode === "create" ? "Novo Paciente" : "Editar Paciente"}
						</h1>
					</div>
				</div>

				<div className="flex items-center gap-3">
					<Link href="/patients">
						<GlassButton variant="glass" className="px-5 py-2.5 text-sm">
							Cancelar
						</GlassButton>
					</Link>
					<GlassButton
						type="submit"
						variant="primary"
						className="px-5 py-2.5 text-sm"
						disabled={isSubmitting || (mode === "edit" && !isDirty)}
					>
						{isSubmitting ? (
							<>
								<span className="material-symbols-outlined text-base animate-spin">
									progress_activity
								</span>
								Salvando...
							</>
						) : (
							<>
								<span className="material-symbols-outlined text-base">save</span>
								{mode === "create" ? "Cadastrar" : "Salvar alterações"}
							</>
						)}
					</GlassButton>
				</div>
			</div>

			{/* ── Tabs ─────────────────────────────────────────────── */}
			<PatientProfileTabs
				tabs={TABS}
				activeTab={activeTab}
				onTabChange={setActiveTab}
				tabErrors={tabErrors.size > 0 ? tabErrors : undefined}
			>
				{/* TAB 0: Dados Básicos — Pessoal + Contato + Emergência */}
				<div className="space-y-4">
					<SectionPersonal form={form} />
					<SectionContact form={form} />
					<SectionEmergency form={form} />
				</div>

				{/* TAB 1: Endereço */}
				<div className="space-y-4">
					<SectionAddress form={form} />
				</div>

				{/* TAB 2: Saúde — Health + Insurance */}
				<div className="space-y-4">
					<SectionHealth form={form} />
					<SectionInsurance form={form} />
				</div>

				{/* TAB 3: Odontológico */}
				<div className="space-y-4">
					<SectionDental form={form} />
				</div>
			</PatientProfileTabs>
		</form>
	);
}

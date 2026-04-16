"use client";

import { useRouter } from "next/navigation";
import { PatientForm } from "@/components/patients/patient-form";
import { createPatient } from "@/lib/data/patients";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

export default function NewPatientPage() {
	const router = useRouter();

	async function onSubmit(data: PatientFormData) {
		await createPatient(data as any);
		router.push("/patients");
	}

	return <PatientForm mode="create" onSubmit={onSubmit} />;
}

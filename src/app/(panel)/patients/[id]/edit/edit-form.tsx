"use client";

import { useRouter } from "next/navigation";
import { PatientForm } from "@/components/patients/patient-form";
import { updatePatient } from "@/lib/data/patients";
import type { Patient } from "@/lib/types/patient";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

interface Props {
	id: string;
	patient: Patient;
}

export function EditPatientForm({ id, patient }: Props) {
	const router = useRouter();

	async function onSubmit(data: PatientFormData) {
		await updatePatient(id, data as any);
		router.push(`/patients/${id}`);
	}

	return <PatientForm mode="edit" defaultValues={patient} onSubmit={onSubmit} />;
}

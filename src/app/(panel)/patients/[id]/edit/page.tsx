"use client";

import { useRouter, useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { PatientForm } from "@/components/patients/patient-form";
import { getPatientById, updatePatient } from "@/lib/data/patients";
import type { PatientFormData } from "@/lib/schemas/patient.schema";

export default function EditPatientPage() {
	const router = useRouter();
	const { id } = useParams<{ id: string }>();
	const patient = getPatientById(id);

	if (!patient) notFound();

	async function onSubmit(data: PatientFormData) {
		updatePatient(id, data);
		router.push(`/patients/${id}`);
	}

	return <PatientForm mode="edit" defaultValues={patient} onSubmit={onSubmit} />;
}

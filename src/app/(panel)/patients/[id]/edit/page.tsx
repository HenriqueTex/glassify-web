import { notFound } from "next/navigation";
import { serverGet } from "@/lib/api-server";
import { EditPatientForm } from "./edit-form";
import type { Patient } from "@/lib/types/patient";

export default async function EditPatientPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;

	let patient: Patient | null = null;
	try {
		const raw = await serverGet<Record<string, unknown>>(`/patients/${id}`);
		patient = {
			...(raw as unknown as Patient),
			id: String(raw.id),
			registrationDate: (raw.createdAt as string)?.split("T")[0] ?? "",
			allergies: (raw.allergies as string[]) ?? [],
			conditions: (raw.conditions as string[]) ?? [],
		};
	} catch {
		notFound();
	}

	if (!patient) notFound();

	return <EditPatientForm id={id} patient={patient} />;
}

import { serverGet } from "@/lib/api-server";
import { ConsultationWorkspace } from "@/components/consultation/consultation-workspace";
import type { Appointment } from "@/lib/types/appointment";
import type { Patient } from "@/lib/types/patient";

// TODO: replace with logged-in user's ID from session/token
const MOCK_DENTIST_ID   = "1";
const MOCK_DENTIST_NAME = "Dr. Aris Fontaine";

export default async function ConsultationPage() {
	let appointments: Appointment[] = [];
	let patients: Patient[] = [];

	try {
		const [apptResult, patientsResult] = await Promise.all([
			serverGet<{ data: Record<string, unknown>[] }>(
				`/appointments?dentistId=${MOCK_DENTIST_ID}&perPage=500`
			),
			serverGet<{ data: Record<string, unknown>[] }>("/patients?perPage=500"),
		]);

		appointments = apptResult.data.map((a) => ({
			...(a as unknown as Appointment),
			id: String(a.id),
			patientId: String(a.patientId),
			dentistId: String(a.dentistId),
		}));

		patients = patientsResult.data.map((p) => ({
			...(p as unknown as Patient),
			id: String(p.id),
			allergies: (p.allergies as string[]) ?? [],
			conditions: (p.conditions as string[]) ?? [],
			registrationDate: (p.createdAt as string)?.split("T")[0] ?? "",
		}));
	} catch {
		// Renders empty state on auth error (middleware handles redirect)
	}

	return (
		<div className="w-full flex justify-center">
			<ConsultationWorkspace
				dentistId={MOCK_DENTIST_ID}
				dentistName={MOCK_DENTIST_NAME}
				appointments={appointments}
				patients={patients}
			/>
		</div>
	);
}

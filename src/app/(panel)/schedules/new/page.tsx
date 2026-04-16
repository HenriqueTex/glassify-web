import { serverGet } from "@/lib/api-server";
import { NewScheduleForm } from "./new-schedule-form";

export default async function NewSchedulePage() {
	let patients: { id: string; name: string; cpf: string }[] = [];

	try {
		const result = await serverGet<{ data: Record<string, unknown>[] }>(
			"/patients?perPage=500&status=active"
		);
		patients = result.data.map((p) => ({
			id: String(p.id),
			name: String(p.name),
			cpf: String(p.cpf),
		}));
	} catch {
		// Renders with empty list; middleware handles auth redirect
	}

	return <NewScheduleForm patients={patients} />;
}

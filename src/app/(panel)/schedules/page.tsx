import { serverGet } from "@/lib/api-server";
import { ScheduleCalendar } from "@/components/schedules/schedule-calendar";
import type { Appointment } from "@/lib/types/appointment";

export default async function SchedulesPage() {
	let appointments: Appointment[] = [];
	let patients: { id: string; name: string; avatarUrl?: string }[] = [];

	try {
		const [apptResult, patientsResult] = await Promise.all([
			serverGet<{ data: Record<string, unknown>[] }>("/appointments?perPage=500"),
			serverGet<{ data: Record<string, unknown>[] }>("/patients?perPage=500"),
		]);

		appointments = apptResult.data.map((a) => ({
			...(a as unknown as Appointment),
			id: String(a.id),
			patientId: String(a.patientId),
			dentistId: String(a.dentistId),
		}));

		patients = patientsResult.data.map((p) => ({
			id: String(p.id),
			name: String(p.name),
			avatarUrl: p.avatarUrl as string | undefined,
		}));
	} catch {
		// Will render empty calendar on auth error (middleware handles redirect)
	}

	return (
		<div className="w-full max-w-7xl mx-auto flex flex-col gap-4 h-full">
			<div>
				<h1 className="text-3xl font-extrabold text-on-surface font-headline">
					Agenda
				</h1>
				<p className="text-sm text-on-surface-variant mt-1">
					Visualize e gerencie todos os atendimentos da clínica.
				</p>
			</div>

			<ScheduleCalendar appointments={appointments} patients={patients} />
		</div>
	);
}

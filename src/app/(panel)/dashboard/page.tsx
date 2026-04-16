import { serverGet } from "@/lib/api-server";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { PatientAvatar } from "@/components/ui/patient-avatar";
import { StatusBadge, type AppointmentStatus } from "@/components/ui/status-badge";
import { GlassButton } from "@/components/ui/glass-button";
import Link from "next/link";

interface DashboardData {
	patientsTotal: number;
	todayAppointments: number;
	nextPatients: Array<{
		id: number;
		time: string;
		treatment: string;
		suite: string;
		status: AppointmentStatus;
		patient?: {
			id: number;
			name: string;
			avatarUrl?: string;
			patientNumber: string;
		};
	}>;
	stats: {
		confirmed: number;
		awaiting: number;
		checkedIn: number;
		inProgress: number;
		completed: number;
		cancelled: number;
		noShow: number;
	};
}

export default async function DashboardPage() {
	let data: DashboardData | null = null;

	try {
		data = await serverGet<DashboardData>("/dashboard");
	} catch {
		// Render with placeholder data on error
	}

	return (
		<GlassCard className="w-full max-w-7xl p-8 md:p-12 flex flex-col gap-10">
			{/* ── Header Section ────────────────────────────────── */}
			<header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
				<div className="space-y-2">
					<h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight font-headline">
						Bom dia, Dr. Aris
					</h1>
					<p className="text-on-surface-variant font-medium text-lg font-body">
						Aqui está o que está acontecendo na sua clínica hoje.
					</p>
				</div>
				<div className="flex flex-wrap gap-4">
					<Link href="/schedules/new">
						<GlassButton variant="primary" className="px-6 py-3 font-semibold text-sm">
							<span className="material-symbols-outlined text-[20px]">add_circle</span>
							<span>Novo Agendamento</span>
						</GlassButton>
					</Link>
					<Link href="/patients/new">
						<GlassButton variant="glass" className="px-6 py-3 font-semibold text-sm border-white/40 hover:bg-white/30 text-on-primary-container">
							<span className="material-symbols-outlined text-[20px]">person_add</span>
							<span>Novo Paciente</span>
						</GlassButton>
					</Link>
				</div>
			</header>

			{/* ── Grid Content ──────────────────────────────────── */}
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">

				{/* Clinic Status Bento (4 columns) */}
				<section className="lg:col-span-4 flex flex-col gap-6">
					<h2 className="text-xl font-bold text-on-surface px-2 font-headline">
						Status da Clínica
					</h2>
					<StatCard
						icon="event_available"
						iconColor="text-indigo-600"
						iconBg="bg-indigo-100"
						badge="Hoje"
						badgeBg="bg-indigo-50"
						badgeColor="text-indigo-500"
						value={String(data?.todayAppointments ?? "—")}
						label="Agendamentos de Hoje"
						variant="low"
						className="h-48"
					/>
					<StatCard
						icon="people"
						iconColor="text-emerald-600"
						iconBg="bg-emerald-100"
						badge="Ativos"
						badgeBg="bg-emerald-50"
						badgeColor="text-emerald-500"
						value={String(data?.patientsTotal ?? "—")}
						label="Total de Pacientes"
						variant="high"
						className="h-48"
					/>
				</section>

				{/* Next Patients Table/List (8 columns) */}
				<section className="lg:col-span-8 space-y-6">
					<div className="flex justify-between items-center px-2">
						<h2 className="text-xl font-bold text-on-surface font-headline">
							Próximos Pacientes
						</h2>
						<Link href="/schedules" className="text-primary text-sm font-semibold hover:underline">
							Ver Calendário Completo
						</Link>
					</div>

					<div className="glass-card rounded-lg overflow-hidden border border-white/20">
						<div className="overflow-x-auto">
							<table className="w-full text-left border-collapse min-w-[600px]">
								<thead>
									<tr className="bg-white/20">
										<th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Horário</th>
										<th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Paciente</th>
										<th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Tratamento</th>
										<th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Status</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-white/10">
									{(data?.nextPatients ?? []).length === 0 ? (
										<tr>
											<td colSpan={4} className="px-6 py-8 text-center text-on-surface-variant text-sm">
												Nenhum agendamento para hoje.
											</td>
										</tr>
									) : (
										(data?.nextPatients ?? []).map((appt) => (
											<tr key={appt.id} className="hover:bg-white/30 transition-colors">
												<td className="px-6 py-5">
													<span className="font-bold text-on-surface">{appt.time}</span>
												</td>
												<td className="px-6 py-5">
													<div className="flex items-center gap-3">
														<PatientAvatar
															name={appt.patient?.name ?? "Paciente"}
															src={appt.patient?.avatarUrl}
														/>
														<div>
															<p className="font-bold text-on-surface">{appt.patient?.name ?? "—"}</p>
															<p className="text-xs text-on-surface-variant">
																ID: {appt.patient?.patientNumber ?? "—"}
															</p>
														</div>
													</div>
												</td>
												<td className="px-6 py-5">
													<div className="flex flex-col">
														<span className="text-sm font-medium text-on-surface">{appt.treatment}</span>
														<span className="text-[10px] text-indigo-500 font-bold uppercase">{appt.suite}</span>
													</div>
												</td>
												<td className="px-6 py-5">
													<StatusBadge status={appt.status} />
												</td>
											</tr>
										))
									)}
								</tbody>
							</table>
						</div>
					</div>
				</section>

			</div>
		</GlassCard>
	);
}

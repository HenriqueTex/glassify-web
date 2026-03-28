import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { PatientAvatar } from "@/components/ui/patient-avatar";
import { StatusBadge, type AppointmentStatus } from "@/components/ui/status-badge";
import { GlassButton } from "@/components/ui/glass-button";

interface PatientRecord {
	id: string;
	time: string;
	name: string;
	avatarSrc?: string;
	patientId: string;
	treatment: string;
	suite: string;
	status: AppointmentStatus;
}

const PATIENTS: PatientRecord[] = [
	{
		id: "1",
		time: "09:30 AM",
		name: "Marcus Holloway",
		avatarSrc:
			"https://lh3.googleusercontent.com/aida-public/AB6AXuBGVGYD58Idlsf41JzsB3ncyFsZhcoBRxtrp3_4-sq6lq4g3nEldG_eJso57kxEnPOWaE45SDZagDlCKPkuRhlyMnHvaj_Wi8j9SukV7PZUM9KRp2ygAcsUIgcg2EuUgxLic98-wYnQ7MMsfVreuhONGEWDnr7KXhgyZ4iyYU-0Gscsrd1G1eTs5RTwtkUjqHCVgO02TXMofygvDpni6oegWQaLgN-pZViH1bHJlyDlGuTTJ6VaQIe1KhA-ofjifrNSjeEo_Jdwf8I",
		patientId: "#DN-1029",
		treatment: "Root Canal Therapy",
		suite: "Suite 04",
		status: "checked-in",
	},
	{
		id: "2",
		time: "10:15 AM",
		name: "Elena Rodriguez",
		avatarSrc:
			"https://lh3.googleusercontent.com/aida-public/AB6AXuCgOQUO_yu71PlMVFOrINiOSuIgytzM5JmaUSsIJl25BINtjpQUrBquuW6lxf9J3TNfj_lcZrmRYt8OPHo7xwuc4Cy7gAURdEc6qVgvg-_KVe5xorNfLWn2S_IXfeAf6oo4pRUoXznqHV0Nw9xQMMSf5PGRWZmgoOWZ-c1tIkdXGWBHfUWny0t9I5WbVsiXxR-fbqXgR4p78yCcZZAvenglx0wVOzTb2O9ZOHkGQ-dODxDO8mVg-ctTiys4Iluj2Nq_P1repOMk8vU",
		patientId: "#DN-1032",
		treatment: "Orthodontic Review",
		suite: "Suite 02",
		status: "confirmed",
	},
	{
		id: "3",
		time: "11:00 AM",
		name: "Julian White",
		patientId: "#DN-1045",
		treatment: "General Scaling",
		suite: "Suite 01",
		status: "awaiting",
	},
];

export default function DashboardPage() {
	return (
		<GlassCard className="w-full max-w-7xl p-8 md:p-12 flex flex-col gap-10">
			{/* ── Header Section ────────────────────────────────── */}
			<header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
				<div className="space-y-2">
					<h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight font-headline">
						Good morning, Dr. Aris
					</h1>
					<p className="text-on-surface-variant font-medium text-lg font-body">
						Here&apos;s what&apos;s happening at your clinic today.
					</p>
				</div>
				<div className="flex flex-wrap gap-4">
					<GlassButton
						variant="primary"
						className="px-6 py-3 font-semibold text-sm"
					>
						<span className="material-symbols-outlined text-[20px]">add_circle</span>
						<span>New Appointment</span>
					</GlassButton>
					<GlassButton
						variant="glass"
						className="px-6 py-3 font-semibold text-sm border-white/40 hover:bg-white/30 text-on-primary-container"
					>
						<span className="material-symbols-outlined text-[20px]">person_add</span>
						<span>Add Patient</span>
					</GlassButton>
				</div>
			</header>

			{/* ── Grid Content ──────────────────────────────────── */}
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">

				{/* Clinic Status Bento (4 columns) */}
				<section className="lg:col-span-4 flex flex-col gap-6">
					<h2 className="text-xl font-bold text-on-surface px-2 font-headline">
						Clinic Status
					</h2>
					<StatCard
						icon="event_available"
						iconColor="text-indigo-600"
						iconBg="bg-indigo-100"
						badge="Confirmed"
						badgeBg="bg-indigo-50"
						badgeColor="text-indigo-500"
						value="24"
						label="Today's Appointments"
						variant="low"
						className="h-48"
					/>
					<StatCard
						icon="payments"
						iconColor="text-emerald-600"
						iconBg="bg-emerald-100"
						badge="+12.5%"
						badgeBg="bg-emerald-50"
						badgeColor="text-emerald-500"
						value="$14,280.00"
						label="Total Daily Earnings"
						variant="high"
						className="h-48"
					/>
				</section>

				{/* Next Patients Table/List (8 columns) */}
				<section className="lg:col-span-8 space-y-6">
					<div className="flex justify-between items-center px-2">
						<h2 className="text-xl font-bold text-on-surface font-headline">
							Next Patients
						</h2>
						<button className="text-primary text-sm font-semibold hover:underline">
							View Full Calendar
						</button>
					</div>

					<div className="glass-card rounded-lg overflow-hidden border border-white/20">
						<div className="overflow-x-auto">
							<table className="w-full text-left border-collapse min-w-[600px]">
								<thead>
									<tr className="bg-white/20">
										<th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
											Time
										</th>
										<th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
											Patient
										</th>
										<th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
											Treatment
										</th>
										<th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
											Status
										</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-white/10">
									{PATIENTS.map((patient) => (
										<tr
											key={patient.id}
											className="hover:bg-white/30 transition-colors"
										>
											<td className="px-6 py-5">
												<span className="font-bold text-on-surface">
													{patient.time}
												</span>
											</td>
											<td className="px-6 py-5">
												<div className="flex items-center gap-3">
													<PatientAvatar
														name={patient.name}
														src={patient.avatarSrc}
													/>
													<div>
														<p className="font-bold text-on-surface">
															{patient.name}
														</p>
														<p className="text-xs text-on-surface-variant">
															ID: {patient.patientId}
														</p>
													</div>
												</div>
											</td>
											<td className="px-6 py-5">
												<div className="flex flex-col">
													<span className="text-sm font-medium text-on-surface">
														{patient.treatment}
													</span>
													<span className="text-[10px] text-indigo-500 font-bold uppercase">
														{patient.suite}
													</span>
												</div>
											</td>
											<td className="px-6 py-5">
												<StatusBadge status={patient.status} />
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
				</section>

			</div>
		</GlassCard>
	);
}

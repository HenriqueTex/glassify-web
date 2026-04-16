import { notFound } from "next/navigation";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { PatientAvatar } from "@/components/ui/patient-avatar";
import { serverGet } from "@/lib/api-server";
import type { Appointment } from "@/lib/types/appointment";
import type { Patient } from "@/lib/types/patient";

const STATUS_CONFIG: Record<
	string,
	{ label: string; color: string; icon: string }
> = {
	confirmed:    { label: "Confirmada",   color: "text-indigo-600 bg-indigo-50",   icon: "check_circle"       },
	awaiting:     { label: "Aguardando",   color: "text-amber-600 bg-amber-50",     icon: "schedule"           },
	"checked-in": { label: "Check-in",     color: "text-sky-600 bg-sky-50",         icon: "login"              },
	"in-progress":{ label: "Em atend.",    color: "text-primary bg-primary/10",     icon: "medical_services"   },
	completed:    { label: "Concluída",    color: "text-emerald-600 bg-emerald-50", icon: "task_alt"           },
	cancelled:    { label: "Cancelada",    color: "text-error bg-error/10",         icon: "cancel"             },
	"no-show":    { label: "Faltou",       color: "text-on-surface-variant bg-surface-variant", icon: "person_off" },
};

function InfoRow({ label, value }: { label: string; value?: string | null }) {
	return (
		<div>
			<p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-0.5">
				{label}
			</p>
			<p className="text-sm font-medium text-on-surface">{value || "—"}</p>
		</div>
	);
}

export default async function ScheduleDetailPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;

	let appointment: Appointment | null = null;
	let patient: Patient | null = null;

	try {
		const raw = await serverGet<Record<string, unknown>>(`/appointments/${id}`);
		appointment = {
			...(raw as unknown as Appointment),
			id: String(raw.id),
			patientId: String(raw.patientId),
			dentistId: String(raw.dentistId),
		};

		// Patient may be preloaded in the appointment response
		if (raw.patient) {
			const p = raw.patient as Record<string, unknown>;
			patient = {
				...(p as unknown as Patient),
				id: String(p.id),
			};
		} else {
			const pRaw = await serverGet<Record<string, unknown>>(
				`/patients/${appointment.patientId}`
			);
			patient = { ...(pRaw as unknown as Patient), id: String(pRaw.id) };
		}
	} catch {
		notFound();
	}

	if (!appointment) notFound();

	const cfg = STATUS_CONFIG[appointment.status] ?? STATUS_CONFIG['awaiting'];

	return (
		<div className="w-full max-w-4xl space-y-6 mx-auto">
			{/* Header */}
			<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
				<div className="flex items-center gap-3">
					<Link href="/schedules" className="flex items-center justify-center size-9 rounded-xl text-on-surface-variant hover:bg-white/30 transition-colors">
						<span className="material-symbols-outlined text-xl">arrow_back</span>
					</Link>
					<div>
						<p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Consulta</p>
						<h1 className="text-2xl font-extrabold text-on-surface font-headline flex items-center gap-2">
							Detalhes do Atendimento
                            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ml-2 ${cfg.color}`}>
                                <span className="material-symbols-outlined text-sm">{cfg.icon}</span>
                                {cfg.label}
                            </span>
						</h1>
					</div>
				</div>

				<div className="flex items-center gap-3">
					<GlassButton variant="glass" className="px-5 py-2.5 text-sm outline-error text-error hover:bg-error/10">
						<span className="material-symbols-outlined text-base">cancel</span>
						Cancelar
					</GlassButton>
					<Link href={`/schedules/${id}/edit`}>
						<GlassButton variant="primary" className="px-5 py-2.5 text-sm disabled:opacity-50">
							<span className="material-symbols-outlined text-base">edit</span>
							Editar
						</GlassButton>
					</Link>
				</div>
			</div>

			<GlassCard className="p-6 md:p-8 space-y-8 relative overflow-hidden">
                <div className="pointer-events-none absolute -top-16 -right-16 size-80 iridescent-sphere opacity-20 rounded-full blur-3xl" />

                {/* Patient Overview */}
                <div className="relative z-10 flex items-center gap-4 p-4 rounded-3xl bg-white/40 ring-1 ring-outline-variant/30">
                    <PatientAvatar name={patient?.name || "Paciente Removido"} src={patient?.avatarUrl} size="lg" />
                    <div className="flex-1">
                        <Link href={`/patients/${appointment.patientId}`}>
                            <h2 className="text-xl font-bold text-on-surface hover:text-primary transition-colors">{patient?.name || "Paciente Removido"}</h2>
                        </Link>
                        <p className="text-sm text-on-surface-variant font-medium mt-0.5">
                            {patient?.cpf ? `CPF: ${patient.cpf}` : "Documento não informado"} • {patient?.phone || "Sem telefone"}
                        </p>
                    </div>
                    <Link href={`/patients/${appointment.patientId}`} className="hidden sm:block">
                        <GlassButton variant="glass" className="px-4 py-2 text-xs">Acessar Prontuário</GlassButton>
                    </Link>
                </div>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Time & Place */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2 pb-2 border-b border-white/20">
                            <span className="material-symbols-outlined text-base text-primary">event</span>
                            Agenda
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <InfoRow label="Data" value={new Date(appointment.date + "T00:00:00").toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })} />
                            <InfoRow label="Horário" value={`${appointment.time} (${appointment.duration} min)`} />
                            <InfoRow label="Profissional" value={appointment.dentistName} />
                            <InfoRow label="Sala" value={appointment.suite} />
                        </div>
                    </div>

                    {/* Clinical Details */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2 pb-2 border-b border-white/20">
                            <span className="material-symbols-outlined text-base text-primary">health_and_safety</span>
                            Clínico
                        </h3>
                        <div className="grid grid-cols-1 gap-4">
                            <InfoRow label="Tratamento / Procedimento" value={appointment.treatment} />
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-0.5">
                                    Notas da Consulta
                                </p>
                                <div className="mt-1 p-3 rounded-xl bg-white/40 border border-outline-variant/20 text-sm text-on-surface">
                                    {appointment.notes ? <p className="italic">"{appointment.notes}"</p> : <p className="text-on-surface-variant italic">Nenhuma anotação registrada.</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Financial Overview */}
                <div className="relative z-10 space-y-4 pt-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2 pb-2 border-b border-white/20">
                        <span className="material-symbols-outlined text-base text-primary">payments</span>
                        Financeiro
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <InfoRow label="Valor do Procedimento" value={appointment.price != null ? appointment.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "—"} />
                        <InfoRow label="Status de Pagamento" value={
                            appointment.paymentStatus === "paid" ? "✅ Pago" :
                            appointment.paymentStatus === "pending" ? "🕒 Pendente" :
                            appointment.paymentStatus === "partial" ? "🔄 Parcial" : "—"
                        } />
                    </div>
                </div>
			</GlassCard>
		</div>
	);
}

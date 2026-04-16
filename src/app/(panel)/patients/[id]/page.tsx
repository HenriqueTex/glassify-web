import { notFound } from "next/navigation";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { PatientAvatar } from "@/components/ui/patient-avatar";
import { PatientStatusBadge } from "@/components/patients/patient-status-badge";
import { PatientProfileTabs } from "@/components/patients/patient-profile-tabs";
import { Odontogram } from "@/components/patients/odontogram";
import { serverGet } from "@/lib/api-server";
import type { Patient } from "@/lib/types/patient";
import type { Appointment, AppointmentStatus } from "@/lib/types/appointment";

// ── Helpers ────────────────────────────────────────────────────────────────

function formatDate(iso?: string) {
	if (!iso) return "—";
	return new Date(iso + "T00:00:00").toLocaleDateString("pt-BR", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
}

function formatCurrency(val?: number) {
	if (val == null) return "—";
	return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcAge(dob: string) {
	const today = new Date();
	const birth = new Date(dob);
	let age = today.getFullYear() - birth.getFullYear();
	if (
		today.getMonth() - birth.getMonth() < 0 ||
		(today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
	)
		age--;
	return age;
}

const GENDER_LABEL: Record<string, string> = {
	male: "Masculino",
	female: "Feminino",
	other: "Outro",
};

const CONTACT_LABEL: Record<string, string> = {
	phone: "Telefone",
	whatsapp: "WhatsApp",
	email: "E-mail",
};

const STATUS_CONFIG: Record<
	AppointmentStatus,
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

const PAYMENT_CONFIG: Record<string, { label: string; color: string }> = {
	paid:    { label: "Pago",    color: "text-emerald-600 bg-emerald-50" },
	pending: { label: "Pendente", color: "text-amber-600 bg-amber-50"   },
	partial: { label: "Parcial", color: "text-sky-600 bg-sky-50"         },
};

// ── Sub-components ─────────────────────────────────────────────────────────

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

function SectionCard({
	icon,
	title,
	children,
}: {
	icon: string;
	title: string;
	children: React.ReactNode;
}) {
	return (
		<GlassCard className="p-5 space-y-4">
			<h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
				<span className="material-symbols-outlined text-base text-primary">{icon}</span>
				{title}
			</h3>
			{children}
		</GlassCard>
	);
}

function Tag({ children, variant = "default" }: { children: React.ReactNode; variant?: "error" | "primary" | "default" }) {
	const colors = {
		error: "bg-error/10 text-error",
		primary: "bg-primary/10 text-primary",
		default: "bg-surface-container text-on-surface-variant",
	};
	return (
		<span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[variant]}`}>
			{children}
		</span>
	);
}

// ── Page ───────────────────────────────────────────────────────────────────

export default async function PatientDetailPage({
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

	let appointments: Appointment[] = [];
	try {
		const apptResult = await serverGet<{ data: Record<string, unknown>[] }>(
			`/appointments/patient/${id}?perPage=100`
		);
		appointments = apptResult.data.map((a) => ({
			...(a as unknown as Appointment),
			id: String(a.id),
			patientId: String(a.patientId),
			dentistId: String(a.dentistId),
		}));
	} catch {
		appointments = [];
	}
	const completedCount = appointments.filter((a) => a.status === "completed").length;
	const totalSpent = appointments
		.filter((a) => a.status === "completed" && a.paymentStatus === "paid")
		.reduce((s, a) => s + (a.price ?? 0), 0);
	const nextAppt = appointments.find(
		(a) => a.status === "confirmed" || a.status === "awaiting"
	);

	return (
		<div className="w-full max-w-5xl space-y-5">
			{/* ── Breadcrumb ─────────────────────────────────────────── */}
			<div className="flex items-center gap-2 text-xs text-on-surface-variant">
				<Link href="/patients" className="hover:text-primary transition-colors">
					Pacientes
				</Link>
				<span className="material-symbols-outlined text-sm">chevron_right</span>
				<span className="font-semibold text-on-surface">{patient.name}</span>
			</div>

			{/* ── Hero Card ──────────────────────────────────────────── */}
			<GlassCard className="p-6 relative overflow-hidden">
				{/* Background decoration */}
				<div className="pointer-events-none absolute -top-16 -right-16 size-64 iridescent-sphere opacity-20 rounded-full" />

				<div className="relative z-10 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
					{/* Avatar */}
					<PatientAvatar name={patient.name} src={patient.avatarUrl} size="lg" />

					{/* Info */}
					<div className="flex-1 min-w-0">
						<div className="flex flex-wrap items-center gap-2.5 mb-1">
							<h1 className="text-2xl font-extrabold text-on-surface font-headline">
								{patient.name}
							</h1>
							<PatientStatusBadge status={patient.status} />
							{patient.allergies.length > 0 && (
								<span className="inline-flex items-center gap-1 rounded-full bg-error/10 text-error px-2.5 py-0.5 text-xs font-bold">
									<span className="material-symbols-outlined text-sm">warning</span>
									Alergias
								</span>
							)}
							{patient.isPregnant && (
								<span className="inline-flex items-center gap-1 rounded-full bg-secondary/10 text-secondary px-2.5 py-0.5 text-xs font-bold">
									<span className="material-symbols-outlined text-sm">pregnant_woman</span>
									Gestante
								</span>
							)}
						</div>

						<div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-on-surface-variant">
							<span className="font-mono font-semibold">{patient.patientNumber}</span>
							<span>{calcAge(patient.dateOfBirth)} anos · {GENDER_LABEL[patient.gender]}</span>
							<span>{patient.phone}</span>
							{patient.email && <span>{patient.email}</span>}
						</div>
					</div>

					{/* Quick actions */}
					<div className="flex flex-wrap gap-2 shrink-0">
						<Link href={`/patients/${patient.id}/edit`}>
							<GlassButton variant="glass" className="px-4 py-2 text-sm gap-1.5">
								<span className="material-symbols-outlined text-base">edit</span>
								Editar
							</GlassButton>
						</Link>
						<GlassButton variant="primary" className="px-4 py-2 text-sm gap-1.5">
							<span className="material-symbols-outlined text-base">add_circle</span>
							Agendar
						</GlassButton>
					</div>
				</div>

				{/* Quick stats */}
				<div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-5 border-t border-white/20">
					<div className="text-center">
						<p className="text-xl font-extrabold text-on-surface">{completedCount}</p>
						<p className="text-xs text-on-surface-variant font-medium">Consultas realizadas</p>
					</div>
					<div className="text-center">
						<p className="text-xl font-extrabold text-on-surface">{formatCurrency(totalSpent)}</p>
						<p className="text-xs text-on-surface-variant font-medium">Total investido</p>
					</div>
					<div className="text-center">
						<p className="text-xl font-extrabold text-on-surface">{formatDate(patient.lastVisitDate)}</p>
						<p className="text-xs text-on-surface-variant font-medium">Última consulta</p>
					</div>
					<div className="text-center">
						<p className="text-xl font-extrabold text-on-surface">
							{nextAppt ? formatDate(nextAppt.date) : "—"}
						</p>
						<p className="text-xs text-on-surface-variant font-medium">Próxima consulta</p>
					</div>
				</div>
			</GlassCard>

			{/* ── Tabs ───────────────────────────────────────────────── */}
			<PatientProfileTabs
				tabs={[
					{ id: "overview",     label: "Visão Geral",   icon: "person"           },
					{ id: "appointments", label: "Consultas",     icon: "calendar_month"   },
					{ id: "odontogram",   label: "Prontuário",    icon: "dentistry"        },
					{ id: "documents",    label: "Documentos",    icon: "folder"           },
				]}
			>
				{/* ── TAB 1: Visão Geral ──────────────────────────────── */}
				<div className="space-y-4">
					{/* Dados Pessoais + Contato */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<SectionCard icon="person" title="Dados Pessoais">
							<div className="grid grid-cols-2 gap-4">
								<InfoRow label="CPF" value={patient.cpf} />
								<InfoRow label="RG" value={patient.rg} />
								<InfoRow label="Nascimento" value={formatDate(patient.dateOfBirth)} />
								<InfoRow label="Tipo Sanguíneo" value={patient.bloodType} />
							</div>
						</SectionCard>

						<SectionCard icon="contacts" title="Contato">
							<div className="grid grid-cols-2 gap-4">
								<InfoRow label="Telefone" value={patient.phone} />
								<InfoRow label="Tel. Alternativo" value={patient.phoneAlt} />
								<InfoRow label="E-mail" value={patient.email} />
								<InfoRow label="Preferência" value={CONTACT_LABEL[patient.preferredContact]} />
							</div>
						</SectionCard>
					</div>

					{/* Endereço */}
					<SectionCard icon="home_pin" title="Endereço">
						<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
							<InfoRow label="CEP" value={patient.zipCode} />
							<div className="md:col-span-3">
								<InfoRow
									label="Logradouro"
									value={`${patient.street}, ${patient.number}${patient.complement ? ` — ${patient.complement}` : ""}`}
								/>
							</div>
							<InfoRow label="Bairro" value={patient.neighborhood} />
							<InfoRow label="Cidade" value={patient.city} />
							<InfoRow label="UF" value={patient.state} />
						</div>
					</SectionCard>

					{/* Saúde + Convênio */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<SectionCard icon="favorite" title="Informações de Saúde">
							<div className="grid grid-cols-2 gap-4">
								<InfoRow label="Fumante" value={patient.isSmoker ? "Sim" : "Não"} />
								{patient.isPregnant !== undefined && (
									<InfoRow label="Gestante" value={patient.isPregnant ? "Sim" : "Não"} />
								)}
								{patient.medications && (
									<div className="col-span-2">
										<InfoRow label="Medicamentos" value={patient.medications} />
									</div>
								)}
							</div>

							{patient.allergies.length > 0 && (
								<div>
									<p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
										Alergias
									</p>
									<div className="flex flex-wrap gap-2">
										{patient.allergies.map((a) => (
											<Tag key={a} variant="error">{a}</Tag>
										))}
									</div>
								</div>
							)}

							{patient.conditions.length > 0 && (
								<div>
									<p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
										Condições sistêmicas
									</p>
									<div className="flex flex-wrap gap-2">
										{patient.conditions.map((c) => (
											<Tag key={c} variant="primary">{c}</Tag>
										))}
									</div>
								</div>
							)}
						</SectionCard>

						<div className="space-y-4">
							<SectionCard icon="health_and_safety" title="Convênio">
								{patient.hasInsurance ? (
									<div className="grid grid-cols-1 gap-4">
										<InfoRow label="Plano" value={patient.insurancePlan} />
										<InfoRow label="Nº Carteirinha" value={patient.insuranceCardNumber} />
										<InfoRow label="Validade" value={formatDate(patient.insuranceValidity)} />
									</div>
								) : (
									<p className="text-sm text-on-surface-variant">Paciente sem convênio — particular.</p>
								)}
							</SectionCard>

							<SectionCard icon="emergency" title="Contato de Emergência">
								<div className="grid grid-cols-1 gap-3">
									<InfoRow label="Nome" value={patient.emergencyName} />
									<InfoRow label="Parentesco" value={patient.emergencyRelationship} />
									<InfoRow label="Telefone" value={patient.emergencyPhone} />
								</div>
							</SectionCard>
						</div>
					</div>

					{/* Histórico Odontológico */}
					<SectionCard icon="dentistry" title="Histórico Odontológico">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<InfoRow label="Queixa principal" value={patient.chiefComplaint} />
							<InfoRow label="Dentista anterior" value={patient.previousDentist} />
							{patient.dentalNotes && (
								<div className="md:col-span-2">
									<InfoRow label="Notas odontológicas" value={patient.dentalNotes} />
								</div>
							)}
							{patient.observations && (
								<div className="md:col-span-2">
									<InfoRow label="Observações gerais" value={patient.observations} />
								</div>
							)}
						</div>
					</SectionCard>
				</div>

				{/* ── TAB 2: Consultas ────────────────────────────────── */}
				<div className="space-y-3">
					{appointments.length === 0 ? (
						<GlassCard className="p-8 text-center">
							<span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2 block">
								calendar_today
							</span>
							<p className="text-on-surface-variant font-medium">Nenhuma consulta registrada.</p>
						</GlassCard>
					) : (
						appointments.map((appt) => {
							const cfg = STATUS_CONFIG[appt.status];
							const pay = appt.paymentStatus ? PAYMENT_CONFIG[appt.paymentStatus] : null;
							const isPast = new Date(appt.date) < new Date();

							return (
								<GlassCard
									key={appt.id}
									className={`p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center ${
										!isPast ? "ring-1 ring-primary/20" : ""
									}`}
								>
									{/* Date column */}
									<div className="shrink-0 text-center w-14">
										<p className="text-lg font-extrabold text-on-surface leading-none">
											{new Date(appt.date + "T00:00:00").getDate().toString().padStart(2, "0")}
										</p>
										<p className="text-[10px] font-bold uppercase text-on-surface-variant">
											{new Date(appt.date + "T00:00:00").toLocaleDateString("pt-BR", { month: "short" })}
										</p>
										<p className="text-xs text-on-surface-variant">{appt.time}</p>
									</div>

									{/* Separator */}
									<div className="hidden sm:block w-px h-12 bg-outline-variant/30 shrink-0" />

									{/* Main info */}
									<div className="flex-1 min-w-0">
										<p className="font-semibold text-on-surface">{appt.treatment}</p>
										<div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-0.5 text-xs text-on-surface-variant">
											<span className="flex items-center gap-1">
												<span className="material-symbols-outlined text-sm">stethoscope</span>
												{appt.dentistName}
											</span>
											<span className="flex items-center gap-1">
												<span className="material-symbols-outlined text-sm">meeting_room</span>
												{appt.suite}
											</span>
											<span className="flex items-center gap-1">
												<span className="material-symbols-outlined text-sm">timer</span>
												{appt.duration} min
											</span>
										</div>
										{appt.notes && (
											<p className="text-xs text-on-surface-variant mt-1 italic">"{appt.notes}"</p>
										)}
									</div>

									{/* Status + price */}
									<div className="flex flex-col items-end gap-2 shrink-0">
										<span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${cfg.color}`}>
											<span className="material-symbols-outlined text-sm">{cfg.icon}</span>
											{cfg.label}
										</span>
										{appt.price != null && (
											<div className="flex items-center gap-1.5">
												<span className="text-sm font-bold text-on-surface">{formatCurrency(appt.price)}</span>
												{pay && (
													<span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${pay.color}`}>
														{pay.label}
													</span>
												)}
											</div>
										)}
										<Link href={`/schedules/${appt.id}`} className="mt-1 block">
											<span className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-1 transition-all">
												Ver Detalhes <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
											</span>
										</Link>
									</div>
								</GlassCard>
							);
						})
					)}
				</div>

				{/* ── TAB 3: Odontograma & Prontuário ──────────────────────────────── */}
				<div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
					<div className="xl:col-span-2">
						<GlassCard className="p-6 h-full">
							<div className="flex items-center justify-between mb-5">
								<div>
									<h3 className="text-base font-bold text-on-surface font-headline">
										Odontograma Digital
									</h3>
									<p className="text-xs text-on-surface-variant mt-0.5">
										Numeração FDI · Clique para marcar / desmarcar um dente
									</p>
								</div>
							</div>
							<Odontogram />
						</GlassCard>
					</div>
					<div className="xl:col-span-1">
						<GlassCard className="p-6 h-full">
							<h3 className="text-base font-bold text-on-surface font-headline mb-4">
								Novo Registro Clínico
							</h3>
							<div className="space-y-4">
								<div className="flex flex-col gap-1.5">
									<label className="text-xs font-bold text-on-surface-variant">Dente ou Região (Opcional)</label>
									<input type="text" placeholder="Ex: 36 ou Arcada Superior" className="w-full bg-white/50 border border-white/40 rounded-xl px-3 py-2 text-sm focus:border-primary/50 outline-none" />
								</div>
								<div className="flex flex-col gap-1.5">
									<label className="text-xs font-bold text-on-surface-variant">Procedimento Exato / Conduta</label>
									<textarea rows={4} placeholder="Descreva os achados clínicos e a conduta..." className="w-full bg-white/50 border border-white/40 rounded-xl px-3 py-2 text-sm focus:border-primary/50 outline-none"></textarea>
								</div>
								<div className="flex flex-col gap-1.5">
									<label className="text-xs font-bold text-on-surface-variant">Assinatura / Dentista</label>
									<input type="text" disabled defaultValue="Dr. Aris Fontaine" className="w-full bg-surface-dim border border-white/20 rounded-xl px-3 py-2 text-sm text-on-surface-variant cursor-not-allowed" />
								</div>
								<GlassButton variant="primary" className="w-full justify-center py-2.5">
									Salvar no Prontuário
								</GlassButton>
							</div>
						</GlassCard>
					</div>
				</div>

				{/* ── TAB 4: Documentos ────────────────────────────────── */}
				<div className="space-y-4">
					<GlassCard className="p-6">
						<div className="flex items-center justify-between mb-4">
							<div>
								<h3 className="text-base font-bold text-on-surface font-headline">Arquivos do Paciente</h3>
								<p className="text-xs text-on-surface-variant mt-0.5">PDFs, Imagens Panorâmicas e Termos de Consentimento.</p>
							</div>
							<GlassButton variant="primary" className="px-4 py-2 gap-2 text-sm">
								<span className="material-symbols-outlined text-base">upload</span>
								Upload
							</GlassButton>
						</div>
						
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
							<div className="flex items-center gap-3 p-3 rounded-2xl border border-outline-variant/30 bg-surface-container hover:bg-white/40 transition-colors">
								<div className="size-10 shrink-0 rounded-lg bg-error/10 text-error flex items-center justify-center">
									<span className="material-symbols-outlined">picture_as_pdf</span>
								</div>
								<div className="flex-1 min-w-0">
									<p className="text-sm font-semibold text-on-surface truncate">Termo_Consentimento_LGPD.pdf</p>
									<p className="text-[10px] uppercase font-bold text-on-surface-variant">120 KB · 12 Jan 2026</p>
								</div>
							</div>
							<div className="flex items-center gap-3 p-3 rounded-2xl border border-outline-variant/30 bg-surface-container hover:bg-white/40 transition-colors">
								<div className="size-10 shrink-0 rounded-lg bg-sky-500/10 text-sky-600 flex items-center justify-center">
									<span className="material-symbols-outlined">image</span>
								</div>
								<div className="flex-1 min-w-0">
									<p className="text-sm font-semibold text-on-surface truncate">Panoramica_Marco_2026.png</p>
									<p className="text-[10px] uppercase font-bold text-on-surface-variant">4.2 MB · 05 Mar 2026</p>
								</div>
							</div>
						</div>
					</GlassCard>
				</div>
			</PatientProfileTabs>
		</div>
	);
}

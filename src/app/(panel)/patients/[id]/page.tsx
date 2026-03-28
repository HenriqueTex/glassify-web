import { notFound } from "next/navigation";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { PatientAvatar } from "@/components/ui/patient-avatar";
import { PatientStatusBadge } from "@/components/patients/patient-status-badge";
import { getPatientById } from "@/lib/data/patients";

function formatDate(iso?: string) {
	if (!iso) return "—";
	return new Date(iso + "T00:00:00").toLocaleDateString("pt-BR");
}

function calcAge(dob: string) {
	const today = new Date();
	const birth = new Date(dob);
	let age = today.getFullYear() - birth.getFullYear();
	if (today.getMonth() - birth.getMonth() < 0 || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;
	return age;
}

const GENDER_LABEL: Record<string, string> = {
	male: "Masculino", female: "Feminino", other: "Outro",
};

const CONTACT_LABEL: Record<string, string> = {
	phone: "Telefone", whatsapp: "WhatsApp", email: "E-mail",
};

function InfoRow({ label, value }: { label: string; value?: string | null }) {
	return (
		<div>
			<p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-0.5">{label}</p>
			<p className="text-sm font-medium text-on-surface">{value || "—"}</p>
		</div>
	);
}

function Section({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
	return (
		<GlassCard className="p-6 space-y-4">
			<h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
				<span className="material-symbols-outlined text-base text-primary">{icon}</span>
				{title}
			</h2>
			{children}
		</GlassCard>
	);
}

export default function PatientDetailPage({ params }: { params: { id: string } }) {
	const patient = getPatientById(params.id);
	if (!patient) notFound();

	return (
		<div className="w-full max-w-4xl space-y-4">
			{/* ── Header ──────────────────────────────────────────── */}
			<div className="flex items-center justify-between mb-2">
				<div className="flex items-center gap-3">
					<Link
						href="/patients"
						className="flex items-center justify-center size-9 rounded-xl text-on-surface-variant hover:bg-white/30 transition-colors"
					>
						<span className="material-symbols-outlined text-xl">arrow_back</span>
					</Link>
					<div>
						<p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
							Pacientes
						</p>
						<h1 className="text-2xl font-extrabold text-on-surface font-headline">
							Prontuário
						</h1>
					</div>
				</div>
				<Link href={`/patients/${patient.id}/edit`}>
					<GlassButton variant="primary" className="px-5 py-2.5 text-sm">
						<span className="material-symbols-outlined text-base">edit</span>
						Editar
					</GlassButton>
				</Link>
			</div>

			{/* ── Identity card ───────────────────────────────────── */}
			<GlassCard className="p-6">
				<div className="flex items-center gap-5">
					<PatientAvatar name={patient.name} src={patient.avatarUrl} size="md" />
					<div className="flex-1 min-w-0">
						<div className="flex items-center gap-3 flex-wrap">
							<h2 className="text-xl font-extrabold text-on-surface font-headline truncate">
								{patient.name}
							</h2>
							<PatientStatusBadge status={patient.status} />
							{patient.allergies.length > 0 && (
								<span className="inline-flex items-center gap-1 rounded-full bg-error/10 text-error px-2.5 py-0.5 text-xs font-semibold">
									<span className="material-symbols-outlined text-sm">warning</span>
									Alergias
								</span>
							)}
						</div>
						<div className="flex gap-6 mt-1 flex-wrap">
							<span className="text-sm text-on-surface-variant font-mono">{patient.patientNumber}</span>
							<span className="text-sm text-on-surface-variant">{calcAge(patient.dateOfBirth)} anos · {GENDER_LABEL[patient.gender]}</span>
							<span className="text-sm text-on-surface-variant">Cadastro: {formatDate(patient.registrationDate)}</span>
						</div>
					</div>
				</div>
			</GlassCard>

			{/* ── Dados Pessoais ──────────────────────────────────── */}
			<Section icon="person" title="Dados Pessoais">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					<InfoRow label="CPF" value={patient.cpf} />
					<InfoRow label="RG" value={patient.rg} />
					<InfoRow label="Nascimento" value={formatDate(patient.dateOfBirth)} />
					<InfoRow label="Tipo Sanguíneo" value={patient.bloodType} />
				</div>
			</Section>

			{/* ── Contato ─────────────────────────────────────────── */}
			<Section icon="contacts" title="Contato">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					<InfoRow label="Telefone" value={patient.phone} />
					<InfoRow label="Tel. Alternativo" value={patient.phoneAlt} />
					<InfoRow label="E-mail" value={patient.email} />
					<InfoRow label="Preferência" value={CONTACT_LABEL[patient.preferredContact]} />
				</div>
			</Section>

			{/* ── Endereço ────────────────────────────────────────── */}
			<Section icon="home_pin" title="Endereço">
				<div className="grid grid-cols-2 md:grid-cols-3 gap-4">
					<InfoRow label="CEP" value={patient.zipCode} />
					<div className="md:col-span-2">
						<InfoRow
							label="Logradouro"
							value={`${patient.street}, ${patient.number}${patient.complement ? ` — ${patient.complement}` : ""}`}
						/>
					</div>
					<InfoRow label="Bairro" value={patient.neighborhood} />
					<InfoRow label="Cidade" value={patient.city} />
					<InfoRow label="UF" value={patient.state} />
				</div>
			</Section>

			{/* ── Saúde ───────────────────────────────────────────── */}
			<Section icon="favorite" title="Saúde">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					<InfoRow label="Tipo Sanguíneo" value={patient.bloodType} />
					<InfoRow label="Fumante" value={patient.isSmoker ? "Sim" : "Não"} />
					{patient.isPregnant !== undefined && (
						<InfoRow label="Gestante" value={patient.isPregnant ? "Sim" : "Não"} />
					)}
				</div>
				{patient.allergies.length > 0 && (
					<div>
						<p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Alergias</p>
						<div className="flex flex-wrap gap-2">
							{patient.allergies.map((a) => (
								<span key={a} className="rounded-full bg-error/10 text-error px-2.5 py-0.5 text-xs font-semibold">
									{a}
								</span>
							))}
						</div>
					</div>
				)}
				{patient.conditions.length > 0 && (
					<div>
						<p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Condições</p>
						<div className="flex flex-wrap gap-2">
							{patient.conditions.map((c) => (
								<span key={c} className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-semibold">
									{c}
								</span>
							))}
						</div>
					</div>
				)}
				{patient.medications && (
					<InfoRow label="Medicamentos" value={patient.medications} />
				)}
			</Section>

			{/* ── Convênio ────────────────────────────────────────── */}
			<Section icon="health_and_safety" title="Convênio">
				{patient.hasInsurance ? (
					<div className="grid grid-cols-2 md:grid-cols-3 gap-4">
						<InfoRow label="Plano" value={patient.insurancePlan} />
						<InfoRow label="Nº Carteirinha" value={patient.insuranceCardNumber} />
						<InfoRow label="Validade" value={formatDate(patient.insuranceValidity)} />
					</div>
				) : (
					<p className="text-sm text-on-surface-variant">Paciente sem convênio.</p>
				)}
			</Section>

			{/* ── Emergência ──────────────────────────────────────── */}
			<Section icon="emergency" title="Contato de Emergência">
				<div className="grid grid-cols-2 md:grid-cols-3 gap-4">
					<InfoRow label="Nome" value={patient.emergencyName} />
					<InfoRow label="Parentesco" value={patient.emergencyRelationship} />
					<InfoRow label="Telefone" value={patient.emergencyPhone} />
				</div>
			</Section>

			{/* ── Odontológico ────────────────────────────────────── */}
			<Section icon="dentistry" title="Histórico Odontológico">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<InfoRow label="Queixa principal" value={patient.chiefComplaint} />
					<InfoRow label="Última consulta" value={formatDate(patient.lastVisitDate)} />
					<InfoRow label="Dentista anterior" value={patient.previousDentist} />
				</div>
				{patient.dentalNotes && (
					<InfoRow label="Observações odontológicas" value={patient.dentalNotes} />
				)}
				{patient.observations && (
					<InfoRow label="Observações gerais" value={patient.observations} />
				)}
			</Section>
		</div>
	);
}

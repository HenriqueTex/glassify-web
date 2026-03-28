export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
export type Gender = "male" | "female" | "other";
export type PatientStatus = "active" | "inactive";
export type ContactPreference = "phone" | "whatsapp" | "email";

export interface Patient {
	// ── Identificação ─────────────────
	id: string;
	patientNumber: string;        // #DN-XXXX
	name: string;
	cpf: string;
	rg?: string;
	dateOfBirth: string;          // ISO date
	gender: Gender;
	avatarUrl?: string;
	status: PatientStatus;
	registrationDate: string;     // ISO date — auto

	// ── Contato ───────────────────────
	phone: string;
	phoneAlt?: string;
	email?: string;
	preferredContact: ContactPreference;

	// ── Endereço ──────────────────────
	zipCode: string;
	street: string;
	number: string;
	complement?: string;
	neighborhood: string;
	city: string;
	state: string;

	// ── Saúde ─────────────────────────
	bloodType?: BloodType;
	allergies: string[];
	conditions: string[];
	medications: string;
	isSmoker: boolean;
	isPregnant?: boolean;

	// ── Convênio ──────────────────────
	hasInsurance: boolean;
	insurancePlan?: string;
	insuranceCardNumber?: string;
	insuranceValidity?: string;

	// ── Contato de Emergência ─────────
	emergencyName: string;
	emergencyRelationship: string;
	emergencyPhone: string;

	// ── Histórico Odontológico ────────
	chiefComplaint?: string;
	lastVisitDate?: string;
	previousDentist?: string;
	dentalNotes?: string;

	// ── Admin ─────────────────────────
	assignedDentistId?: string;
	observations?: string;
}

export type PatientFilters = {
	name?: string;
	cpf?: string;
	status?: PatientStatus | "";
	gender?: Gender | "";
};

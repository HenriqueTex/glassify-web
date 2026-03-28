import type { Patient } from "@/lib/types/patient";
import type { MetaPagination, RequestData } from "@/components/ui/data-table/data-table";

// ── Seed data ──────────────────────────────────────────────────────────────

const SEED: Patient[] = [
	{
		id: "1",
		patientNumber: "#DN-1001",
		name: "Marcus Holloway",
		cpf: "123.456.789-01",
		rg: "12.345.678-9",
		dateOfBirth: "1985-03-15",
		gender: "male",
		status: "active",
		registrationDate: "2024-01-10",
		phone: "(11) 99999-1111",
		phoneAlt: "(11) 3333-1111",
		email: "marcus.holloway@email.com",
		preferredContact: "whatsapp",
		zipCode: "01310-100",
		street: "Avenida Paulista",
		number: "1000",
		complement: "Apto 42",
		neighborhood: "Bela Vista",
		city: "São Paulo",
		state: "SP",
		bloodType: "O+",
		allergies: ["Penicilina"],
		conditions: ["Hipertensão"],
		medications: "Losartana 50mg",
		isSmoker: false,
		hasInsurance: true,
		insurancePlan: "Unimed",
		insuranceCardNumber: "9876543210",
		insuranceValidity: "2026-12-31",
		emergencyName: "Sandra Holloway",
		emergencyRelationship: "Cônjuge",
		emergencyPhone: "(11) 99888-1111",
		chiefComplaint: "Dor de dente molar inferior",
		lastVisitDate: "2025-11-20",
	},
	{
		id: "2",
		patientNumber: "#DN-1002",
		name: "Elena Rodriguez",
		cpf: "234.567.890-12",
		dateOfBirth: "1992-07-22",
		gender: "female",
		status: "active",
		registrationDate: "2024-02-05",
		phone: "(11) 98888-2222",
		email: "elena.rodriguez@email.com",
		preferredContact: "email",
		zipCode: "04038-001",
		street: "Rua Vergueiro",
		number: "3185",
		neighborhood: "Vila Mariana",
		city: "São Paulo",
		state: "SP",
		bloodType: "A+",
		allergies: ["Látex"],
		conditions: ["Diabetes Tipo 2"],
		medications: "Metformina 850mg",
		isSmoker: false,
		isPregnant: false,
		hasInsurance: true,
		insurancePlan: "Bradesco Saúde",
		insuranceCardNumber: "1122334455",
		insuranceValidity: "2025-06-30",
		emergencyName: "Carlos Rodriguez",
		emergencyRelationship: "Pai",
		emergencyPhone: "(11) 97777-2222",
		chiefComplaint: "Revisão ortodôntica",
		lastVisitDate: "2026-01-15",
	},
	{
		id: "3",
		patientNumber: "#DN-1003",
		name: "Julian White",
		cpf: "345.678.901-23",
		dateOfBirth: "1978-11-08",
		gender: "male",
		status: "active",
		registrationDate: "2024-03-18",
		phone: "(11) 97777-3333",
		preferredContact: "phone",
		zipCode: "05424-150",
		street: "Rua Teodoro Sampaio",
		number: "744",
		neighborhood: "Pinheiros",
		city: "São Paulo",
		state: "SP",
		allergies: [],
		conditions: [],
		medications: "",
		isSmoker: true,
		hasInsurance: false,
		emergencyName: "Mary White",
		emergencyRelationship: "Mãe",
		emergencyPhone: "(11) 96666-3333",
		chiefComplaint: "Raspagem e profilaxia",
		lastVisitDate: "2025-09-10",
	},
	{
		id: "4",
		patientNumber: "#DN-1004",
		name: "Sofia Mendes",
		cpf: "456.789.012-34",
		dateOfBirth: "2001-04-30",
		gender: "female",
		status: "active",
		registrationDate: "2024-04-22",
		phone: "(21) 99999-4444",
		email: "sofia.mendes@email.com",
		preferredContact: "whatsapp",
		zipCode: "22041-001",
		street: "Rua Visconde de Pirajá",
		number: "351",
		neighborhood: "Ipanema",
		city: "Rio de Janeiro",
		state: "RJ",
		bloodType: "B+",
		allergies: ["Dipirona"],
		conditions: [],
		medications: "",
		isSmoker: false,
		isPregnant: false,
		hasInsurance: true,
		insurancePlan: "SulAmérica",
		insuranceCardNumber: "5544332211",
		insuranceValidity: "2027-03-31",
		emergencyName: "Lucas Mendes",
		emergencyRelationship: "Irmão",
		emergencyPhone: "(21) 98888-4444",
		chiefComplaint: "Clareamento dental",
	},
	{
		id: "5",
		patientNumber: "#DN-1005",
		name: "Roberto Alves",
		cpf: "567.890.123-45",
		dateOfBirth: "1965-09-12",
		gender: "male",
		status: "inactive",
		registrationDate: "2023-08-14",
		phone: "(31) 98765-5555",
		email: "roberto.alves@email.com",
		preferredContact: "phone",
		zipCode: "30130-110",
		street: "Avenida Afonso Pena",
		number: "1500",
		neighborhood: "Centro",
		city: "Belo Horizonte",
		state: "MG",
		bloodType: "AB-",
		allergies: ["Penicilina", "Amoxicilina"],
		conditions: ["Hipertensão", "Diabetes Tipo 2"],
		medications: "Atenolol 25mg, Metformina 500mg",
		isSmoker: false,
		hasInsurance: true,
		insurancePlan: "Amil",
		insuranceCardNumber: "9988776655",
		insuranceValidity: "2025-12-31",
		emergencyName: "Ana Alves",
		emergencyRelationship: "Cônjuge",
		emergencyPhone: "(31) 97654-5555",
		chiefComplaint: "Dor crônica na mandíbula",
		lastVisitDate: "2024-06-20",
	},
	{
		id: "6",
		patientNumber: "#DN-1006",
		name: "Camila Ferreira",
		cpf: "678.901.234-56",
		dateOfBirth: "1998-12-01",
		gender: "female",
		status: "active",
		registrationDate: "2025-01-08",
		phone: "(41) 99111-6666",
		email: "camila.ferreira@email.com",
		preferredContact: "whatsapp",
		zipCode: "80010-020",
		street: "Rua XV de Novembro",
		number: "800",
		neighborhood: "Centro",
		city: "Curitiba",
		state: "PR",
		allergies: [],
		conditions: [],
		medications: "",
		isSmoker: false,
		isPregnant: true,
		hasInsurance: false,
		emergencyName: "Pedro Ferreira",
		emergencyRelationship: "Cônjuge",
		emergencyPhone: "(41) 98000-6666",
		chiefComplaint: "Sangramento gengival",
		lastVisitDate: "2026-02-10",
	},
];

let store: Patient[] = [...SEED];
let nextId = SEED.length + 1;

function generatePatientNumber(): string {
	return `#DN-${String(1000 + nextId).padStart(4, "0")}`;
}

// ── CRUD helpers ───────────────────────────────────────────────────────────

export function getPatients(): Patient[] {
	return store;
}

export function getPatientById(id: string): Patient | undefined {
	return store.find((p) => p.id === id);
}

export function createPatient(data: Omit<Patient, "id" | "patientNumber" | "registrationDate">): Patient {
	const patient: Patient = {
		...data,
		id: String(nextId++),
		patientNumber: generatePatientNumber(),
		registrationDate: new Date().toISOString().split("T")[0],
	};
	store = [...store, patient];
	return patient;
}

export function updatePatient(id: string, data: Partial<Patient>): Patient | null {
	const idx = store.findIndex((p) => p.id === id);
	if (idx === -1) return null;
	store = store.map((p) => (p.id === id ? { ...p, ...data } : p));
	return store[idx];
}

export function deletePatient(id: string): void {
	store = store.map((p) => (p.id === id ? { ...p, status: "inactive" } : p));
}

// ── Mock fetcher compatible with DataTable ─────────────────────────────────

export async function fetchPatients(
	params: RequestData
): Promise<{ data: Patient[]; meta: MetaPagination }> {
	await new Promise((r) => setTimeout(r, 300)); // simula latência

	const { formData = {}, page = 0, perPage = 10, sortColumn = "name", sortBy = "asc" } = params;

	let result = [...store];

	// Filtros
	if (formData.name) {
		result = result.filter((p) =>
			p.name.toLowerCase().includes(formData.name.toLowerCase())
		);
	}
	if (formData.cpf) {
		result = result.filter((p) => p.cpf.includes(formData.cpf));
	}
	if (formData.status) {
		result = result.filter((p) => p.status === formData.status);
	}
	if (formData.gender) {
		result = result.filter((p) => p.gender === formData.gender);
	}

	// Ordenação
	result.sort((a, b) => {
		const aVal = String((a as any)[sortColumn] ?? "");
		const bVal = String((b as any)[sortColumn] ?? "");
		return sortBy === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
	});

	const total = result.length;
	const lastPage = Math.max(1, Math.ceil(total / perPage));
	const currentPage = page + 1;
	const slice = result.slice(page * perPage, page * perPage + perPage);

	return {
		data: slice,
		meta: {
			total,
			perPage,
			currentPage,
			lastPage,
			firstPage: 1,
			firstPageUrl: "",
			lastPageUrl: "",
			nextPageUrl: currentPage < lastPage ? "next" : null,
			previousPageUrl: currentPage > 1 ? "prev" : null,
		},
	};
}

import { z } from "zod";

export const patientSchema = z.object({
	// Identificação
	name: z.string().min(2, "Nome deve ter ao menos 2 caracteres"),
	cpf: z.string().min(11, "CPF inválido").max(14, "CPF inválido"),
	rg: z.string().optional(),
	dateOfBirth: z.string().min(1, "Data de nascimento obrigatória"),
	gender: z.enum(["male", "female", "other"], { message: "Selecione o gênero" }),
	avatarUrl: z.string().url().optional().or(z.literal("")),
	status: z.enum(["active", "inactive"]).default("active"),

	// Contato
	phone: z.string().min(10, "Telefone inválido"),
	phoneAlt: z.string().optional(),
	email: z.string().email("E-mail inválido").optional().or(z.literal("")),
	preferredContact: z.enum(["phone", "whatsapp", "email"]).default("whatsapp"),

	// Endereço
	zipCode: z.string().min(8, "CEP inválido"),
	street: z.string().min(1, "Rua obrigatória"),
	number: z.string().min(1, "Número obrigatório"),
	complement: z.string().optional(),
	neighborhood: z.string().min(1, "Bairro obrigatório"),
	city: z.string().min(1, "Cidade obrigatória"),
	state: z.string().length(2, "UF inválida"),

	// Saúde
	bloodType: z.enum(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]).optional().or(z.literal("")),
	allergies: z.array(z.string()).default([]),
	conditions: z.array(z.string()).default([]),
	medications: z.string().default(""),
	isSmoker: z.boolean().default(false),
	isPregnant: z.boolean().optional(),

	// Convênio
	hasInsurance: z.boolean().default(false),
	insurancePlan: z.string().optional(),
	insuranceCardNumber: z.string().optional(),
	insuranceValidity: z.string().optional(),

	// Emergência
	emergencyName: z.string().min(2, "Nome obrigatório"),
	emergencyRelationship: z.string().min(1, "Parentesco obrigatório"),
	emergencyPhone: z.string().min(10, "Telefone inválido"),

	// Odontológico
	chiefComplaint: z.string().optional(),
	lastVisitDate: z.string().optional(),
	previousDentist: z.string().optional(),
	dentalNotes: z.string().optional(),

	// Admin
	observations: z.string().optional(),
});

export type PatientFormData = z.infer<typeof patientSchema>;

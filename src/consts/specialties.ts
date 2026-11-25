export const medicalSpecialties = [
	"Cardiologia",
	"Obstetrícia",
	"Cirurgia Vascular",
	"Oftalmologia",
	"Dermatologia",
	"Ortopedia",
	"Endocrinologia",
	"Otorrinolaringologia",
	"Ginecologia",
	"Pediatria",
	"Medicina Geral e Familiar",
	"Pneumologia",
	"Medicina Interna",
	"Psiquiatria",
	"Nefrologia",
	"Urologia",
	"Neurologia",
] as const;

export const healthSpecialties = [
	"Nutrição",
	"Psicologia",
	"Osteopatia",
	"Psicomotricidade",
	"Podologia",
	"Terapia da Fala",
] as const;

export const dentistrySpecialty = ["Medicina Dentária Geral"] as const;

export const dentistrySpecialties = [
	"ATM",
	"Odontopediatria",
	"Cirurgia Oral",
	"Ortodontia",
	"Endodontia",
	"Periodontologia",
] as const;

export const specialties = [
	...medicalSpecialties,
	...healthSpecialties,
	...dentistrySpecialty,
	...dentistrySpecialties,
] as const;

export type Specialty = (typeof specialties)[number];

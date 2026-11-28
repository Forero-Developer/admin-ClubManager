import { formatBirthDate } from '@/lib/format';

/** Textos de la persona única en el admin. */

export const FIELD_LABELS: Record<string, string> = {
  fullName: 'Nombre',
  documentType: 'Tipo de documento',
  documentNumber: 'Número de documento',
  birthDate: 'Fecha de nacimiento',
  address: 'Dirección',
  neighborhood: 'Barrio',
  school: 'Colegio',
  grade: 'Grado',
  eps: 'EPS',
  bloodType: 'Tipo de sangre',
  weight: 'Peso',
  height: 'Estatura',
  guardian1Name: 'Acudiente principal',
  guardian1Relation: 'Parentesco del acudiente principal',
  guardian1Occupation: 'Ocupación del acudiente principal',
  guardian2Name: 'Segundo acudiente',
  guardian2Relation: 'Parentesco del segundo acudiente',
  guardian2Occupation: 'Ocupación del segundo acudiente',
  phone1Prefix: 'Indicativo del teléfono principal',
  phone1: 'Teléfono principal',
  phone2Prefix: 'Indicativo del teléfono alterno',
  phone2: 'Teléfono alterno',
  email: 'Correo',
  'document:IDENTITY': 'Documento de identidad',
  'document:CIVIL_RECORD': 'Registro civil',
  'document:MEDICAL_EXAM': 'Examen médico',
};

export const SOURCE_LABELS: Record<string, string> = {
  CLUB: 'Club',
  PUBLIC_LINK: 'Registro por link',
  TOURNAMENT_FORM: 'Ficha de un torneo',
  GUARDIAN: 'Acudiente',
  SUPERADMIN: 'ClubSport',
  SCRIPT: 'ClubSport (script)',
};

export const DOCUMENT_LABELS: Record<string, string> = {
  IDENTITY: 'Documento de identidad',
  CIVIL_RECORD: 'Registro civil',
  MEDICAL_EXAM: 'Examen médico',
  OTHER: 'Otro',
};

export const CONSENT_LABELS: Record<string, string> = {
  CLUB_DECLARATION: 'El club declaró que el acudiente autorizó',
  GUARDIAN_LINK: 'El acudiente lo autorizó en el link de registro',
};

export const DOCUMENT_TYPES = ['TI', 'CC', 'RC', 'CE', 'PA'];

export const fieldLabel = (field: string) => FIELD_LABELS[field] ?? field;

/** Valor legible de un cambio. */
export function changeValue(field: string, value: string | null): string {
  if (value === null || value === '') return 'Vacío';
  if (field === 'birthDate') return formatBirthDate(value);
  if (field === 'weight') return `${value} kg`;
  if (field === 'height') return `${value} cm`;
  return value;
}

/** Minutos como "12 h 30 min" o "45 min". */
export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

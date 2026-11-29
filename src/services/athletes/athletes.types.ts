/** Deportista = la persona en todo ClubSport (Athlete); ficha = su inscripción en un club. */

/** WITH_CLUB: con ficha viva · NO_CLUB: sin club · NEEDS_REVIEW: documento por revisar */
export type AthleteFilter = 'WITH_CLUB' | 'NO_CLUB' | 'NEEDS_REVIEW';

export interface AthleteListQuery {
  page?: number;
  limit?: number;
  search?: string;
  filter?: AthleteFilter;
}

export interface AthleteListItem {
  id: string;
  fullName: string;
  documentType: string;
  documentNumber: string;
  birthDate: string;
  photoUrl: string | null;
  needsReview: boolean;
  /** Cuántas fichas tiene (en todos los clubes) */
  fichas: number;
  /** Clubes donde está vivo hoy */
  currentClubs: { id: string; name: string }[];
}

export interface AthletesPage {
  data: AthleteListItem[];
  total: number;
  page: number;
  limit: number;
  lastPage: number;
  /** Cuántos hay en cada filtro con la misma búsqueda (puede no venir si el backend es anterior) */
  counts?: { all: number } & Record<AthleteFilter, number>;
}

export interface AthletePerson {
  fullName: string;
  documentType: string;
  documentNumber: string;
  birthDate: string;
  photoUrl: string | null;
  address: string | null;
  neighborhood: string | null;
  school: string | null;
  grade: string | null;
  eps: string | null;
  bloodType: string | null;
  weight: number | null;
  height: number | null;
  guardian1Name: string | null;
  guardian1Relation: string | null;
  guardian1Occupation: string | null;
  guardian2Name: string | null;
  guardian2Relation: string | null;
  guardian2Occupation: string | null;
  phone1Prefix: string | null;
  phone1: string | null;
  phone2Prefix: string | null;
  phone2: string | null;
  email: string | null;
}

export interface CorrectionsLeft {
  fullName: number;
  birthDate: number;
  documentNumber: number;
}

export interface AthleteDocument {
  id: string;
  type: string;
  name: string;
  fileUrl: string;
  expiresAt: string | null;
  updatedAt: string;
}

export interface AthleteFicha {
  id: string;
  status: string;
  createdAt: string;
  deletedAt: string | null;
  photoUrl: string | null;
  jerseyNumber: number | null;
  category: { name: string } | null;
  club: { id: string; name: string; logoUrl: string | null; status: string; sport: { name: string } | null };
  attendance: { present: number; late: number; absent: number; excused: number; total: number; rate: number | null };
  payments: { count: number; total: number; paid: number; pending: number; overdue: number };
}

export interface SportNumbers {
  matchesPlayed: number;
  starts: number;
  minutes: number;
  goals: number;
  yellowCards: number;
  redCards: number;
}

export interface AthleteStint extends SportNumbers {
  playerId: string;
  club: { name: string; logoUrl: string | null };
  from: string;
  to: string | null;
  status: string;
  tournaments: { id: string; name: string; startDate: string | null; category: string; team: string }[];
}

export interface AthleteTotals extends SportNumbers {
  clubs: number;
  tournaments: number;
}

export interface AthleteConsent {
  id: string;
  method: string;
  createdAt: string;
  club: { id: string; name: string } | null;
  declaredBy: string | null;
}

export interface AthleteChange {
  id: string;
  field: string;
  oldValue: string | null;
  newValue: string | null;
  source: string;
  reason: string | null;
  createdAt: string;
  club: { id: string; name: string } | null;
  byUser: string | null;
}

export interface AthleteDetail {
  id: string;
  person: AthletePerson;
  needsReview: boolean;
  createdAt: string;
  correctionsLeft: CorrectionsLeft;
  documents: AthleteDocument[];
  fichas: AthleteFicha[];
  history: { stints: AthleteStint[]; totals: AthleteTotals };
  consents: AthleteConsent[];
  changes: AthleteChange[];
}

export interface AthleteIdentityUpdate {
  fullName?: string;
  documentType?: string;
  documentNumber?: string;
  birthDate?: string;
  reason: string;
}

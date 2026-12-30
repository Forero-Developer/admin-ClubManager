export type ReleaseNoteKind = 'NEW' | 'IMPROVED' | 'FIXED';
export type ReleaseNoteAudience = 'CLUB_ADMIN' | 'COACH' | 'PARENT' | 'ORGANIZER';
export type ReleaseNotePlatform = 'APP' | 'WEB';
export type ReleaseNoteTarget =
  | 'PLAYERS'
  | 'ATTENDANCE'
  | 'PAYMENTS'
  | 'COACHES'
  | 'EXPENSES'
  | 'REPORTS'
  | 'CALENDAR'
  | 'ANNOUNCEMENTS'
  | 'TRAINING_GROUPS'
  | 'TOURNAMENTS'
  | 'SETTINGS'
  | 'SUBSCRIPTION'
  | 'LINK';

/** Lo que se escribe en el editor y se manda completo al guardar. */
export interface ReleaseNoteInput {
  title: string;
  body: string;
  kind: ReleaseNoteKind;
  audiences: ReleaseNoteAudience[];
  platforms: ReleaseNotePlatform[];
  imageUrl: string | null;
  /** "1.2.8"; null = cualquier versión de la app */
  minAppVersion: string | null;
  /** Se muestra una vez en una ventana */
  featured: boolean;
  actionTarget: ReleaseNoteTarget | null;
  actionLabel: string | null;
  actionUrl: string | null;
}

export interface ReleaseNote extends ReleaseNoteInput {
  id: string;
  /** null = borrador */
  publishedAt: string | null;
  readCount: number;
  /** Links de los PR de GitHub que la crearon; vacío = escrita a mano */
  sources: string[];
  createdAt: string;
  updatedAt: string;
}

export type ReleaseNoteStatus = 'DRAFT' | 'PUBLISHED';

export interface ReleaseNoteListQuery {
  page?: number;
  limit?: number;
  status?: ReleaseNoteStatus;
}

export interface ReleaseNotesPage {
  data: ReleaseNote[];
  total: number;
  page: number;
  lastPage: number;
  limit: number;
}

import type { Tone } from '@/lib/status';
import type {
  ReleaseNoteAudience,
  ReleaseNoteInput,
  ReleaseNoteKind,
  ReleaseNotePlatform,
  ReleaseNoteTarget,
} from '@/services/release-notes/release-notes.types';

export interface Option<T extends string> {
  value: T;
  label: string;
}

export const KINDS: (Option<ReleaseNoteKind> & { tone: Tone })[] = [
  { value: 'NEW', label: 'Nuevo', tone: 'success' },
  { value: 'IMPROVED', label: 'Mejorado', tone: 'info' },
  { value: 'FIXED', label: 'Corregido', tone: 'warning' },
];

export const AUDIENCES: Option<ReleaseNoteAudience>[] = [
  { value: 'CLUB_ADMIN', label: 'Administradores' },
  { value: 'COACH', label: 'Entrenadores' },
  { value: 'PARENT', label: 'Deportistas y acudientes' },
  { value: 'ORGANIZER', label: 'Organizadores' },
];

export const PLATFORMS: Option<ReleaseNotePlatform>[] = [
  { value: 'APP', label: 'App' },
  { value: 'WEB', label: 'Web' },
];

export const TARGETS: Option<ReleaseNoteTarget>[] = [
  { value: 'PLAYERS', label: 'Deportistas' },
  { value: 'ATTENDANCE', label: 'Asistencia' },
  { value: 'PAYMENTS', label: 'Pagos' },
  { value: 'EXPENSES', label: 'Gastos' },
  { value: 'COACHES', label: 'Personal técnico' },
  { value: 'TRAINING_GROUPS', label: 'Grupos' },
  { value: 'CALENDAR', label: 'Calendario' },
  { value: 'ANNOUNCEMENTS', label: 'Convocatorias' },
  { value: 'TOURNAMENTS', label: 'Torneos' },
  { value: 'REPORTS', label: 'Reportes' },
  { value: 'SETTINGS', label: 'Configuración' },
  { value: 'SUBSCRIPTION', label: 'Suscripción' },
  { value: 'LINK', label: 'Un link' },
];

export const DEFAULT_ACTION_LABEL = 'Ver ahora';
export const TITLE_LIMIT = 80;
export const BODY_LIMIT = 600;
export const ACTION_LABEL_LIMIT = 30;

export const EMPTY_NOTE: ReleaseNoteInput = {
  title: '',
  body: '',
  kind: 'NEW',
  audiences: ['CLUB_ADMIN'],
  platforms: ['APP', 'WEB'],
  imageUrl: null,
  minAppVersion: null,
  featured: false,
  actionTarget: null,
  actionLabel: null,
  actionUrl: null,
};

export const kindOf = (kind: ReleaseNoteKind) => KINDS.find((k) => k.value === kind) ?? KINDS[0];

/** ".../clubmanager/pull/214" → "clubmanager #214" */
export const pullRequestLabel = (url: string) => {
  const [, repo, number] = /([^/]+)\/pull\/(\d+)/.exec(url) ?? [];
  return repo ? `${repo} #${number}` : url;
};

export const labelsOf = <T extends string>(options: Option<T>[], values: T[]) =>
  options.filter((option) => values.includes(option.value)).map((option) => option.label);

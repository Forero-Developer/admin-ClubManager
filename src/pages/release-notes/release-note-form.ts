import type { ReleaseNote, ReleaseNoteInput } from '@/services/release-notes/release-notes.types';

export type NoteErrors = Partial<Record<keyof ReleaseNoteInput, string>>;

/** Solo lo que se edita: sin id, fechas ni lecturas. */
export function inputOf(note: ReleaseNote): ReleaseNoteInput {
  return {
    title: note.title,
    body: note.body,
    kind: note.kind,
    audiences: note.audiences,
    platforms: note.platforms,
    imageUrl: note.imageUrl,
    minAppVersion: note.minAppVersion,
    featured: note.featured,
    actionTarget: note.actionTarget,
    actionLabel: note.actionLabel,
    actionUrl: note.actionUrl,
  };
}

export const sameNote = (a: ReleaseNoteInput, b: ReleaseNoteInput) => JSON.stringify(a) === JSON.stringify(b);

/** Lo que falta para guardar, por campo. Vacío = se puede guardar. */
export function errorsOf(note: ReleaseNoteInput): NoteErrors {
  const errors: NoteErrors = {};
  if (!note.title.trim()) errors.title = 'Escribe el título.';
  if (!note.body.trim()) errors.body = 'Escribe qué cambió.';
  if (note.audiences.length === 0) errors.audiences = 'Elige quién la ve.';
  if (note.platforms.length === 0) errors.platforms = 'Elige la app, la web o ambas.';
  if (note.minAppVersion && !/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(note.minAppVersion)) {
    errors.minAppVersion = 'Escríbela como 1.2.8.';
  }
  if (note.actionTarget === 'LINK' && !/^https:\/\/\S+\.\S+/.test(note.actionUrl ?? '')) {
    errors.actionUrl = 'Pega un link que empiece por https://';
  }
  return errors;
}

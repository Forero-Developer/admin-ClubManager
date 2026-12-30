import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { ReleaseNote, ReleaseNoteInput, ReleaseNoteListQuery, ReleaseNotesPage } from './release-notes.types';

const { releaseNotes } = ENDPOINTS;

export const releaseNotesService = {
  getAll: (params?: ReleaseNoteListQuery) => apiClient.get<unknown, ReleaseNotesPage>(releaseNotes.list, { params }),
  getById: (id: string) => apiClient.get<unknown, ReleaseNote>(releaseNotes.byId(id)),
  /** Sin id crea un borrador; con id guarda los cambios */
  save: (id: string | null, note: ReleaseNoteInput) =>
    id
      ? apiClient.put<unknown, ReleaseNote>(releaseNotes.byId(id), note)
      : apiClient.post<unknown, ReleaseNote>(releaseNotes.list, note),
  publish: (id: string) => apiClient.post<unknown, ReleaseNote>(releaseNotes.publish(id)),
  unpublish: (id: string) => apiClient.post<unknown, ReleaseNote>(releaseNotes.unpublish(id)),
  delete: (id: string) => apiClient.delete<unknown, { deleted: boolean }>(releaseNotes.byId(id)),
  uploadImage: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return apiClient.post<unknown, { imageUrl: string }>(releaseNotes.image, form, { timeout: 60_000 });
  },
};

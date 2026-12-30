import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getErrorMessage } from '@/lib/errors';
import { releaseNotesService } from '@/services/release-notes/release-notes.service';
import type { ReleaseNote, ReleaseNoteInput, ReleaseNoteListQuery } from '@/services/release-notes/release-notes.types';

const keys = {
  all: ['release-notes'] as const,
  lists: ['release-notes', 'list'] as const,
  list: (params: ReleaseNoteListQuery) => ['release-notes', 'list', params] as const,
  detail: (id: string) => ['release-notes', 'detail', id] as const,
};

export function useReleaseNotes(params: ReleaseNoteListQuery) {
  return useQuery({
    queryKey: keys.list(params),
    queryFn: () => releaseNotesService.getAll(params),
    placeholderData: keepPreviousData,
  });
}

export function useReleaseNote(id?: string) {
  return useQuery({
    queryKey: keys.detail(id ?? ''),
    queryFn: () => releaseNotesService.getById(id as string),
    enabled: !!id,
    // Mientras se edita no se recarga por debajo
    refetchOnWindowFocus: false,
  });
}

/** Guardar, publicar, retirar y borrar: todas dejan la lista y el detalle al día. */
export function useReleaseNoteActions() {
  const queryClient = useQueryClient();
  const refresh = (note: ReleaseNote) => {
    queryClient.setQueryData(keys.detail(note.id), note);
    void queryClient.invalidateQueries({ queryKey: keys.lists });
  };
  const failed = (fallback: string) => (error: unknown) => {
    toast.error(getErrorMessage(error, fallback));
  };

  const save = useMutation({
    mutationFn: ({ id, note }: { id: string | null; note: ReleaseNoteInput }) => releaseNotesService.save(id, note),
    onSuccess: refresh,
    onError: failed('No se pudo guardar'),
  });
  const publish = useMutation({
    mutationFn: releaseNotesService.publish,
    onSuccess: refresh,
    onError: failed('Quedó guardada, pero no se pudo publicar'),
  });
  const unpublish = useMutation({
    mutationFn: releaseNotesService.unpublish,
    onSuccess: refresh,
    onError: failed('No se pudo retirar'),
  });
  const remove = useMutation({
    mutationFn: releaseNotesService.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.lists }),
    onError: failed('No se pudo borrar'),
  });

  return { save, publish, unpublish, remove };
}

export function useUploadReleaseNoteImage() {
  return useMutation({
    mutationFn: releaseNotesService.uploadImage,
    onError: (error) => toast.error(getErrorMessage(error, 'No se pudo subir la imagen')),
  });
}

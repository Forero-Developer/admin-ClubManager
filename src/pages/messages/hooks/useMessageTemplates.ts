import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getErrorMessage } from '@/lib/errors';
import { messageTemplatesService } from '@/services/message-templates/message-templates.service';
import type { MessageTemplates } from '@/services/message-templates/message-templates.types';

const QUERY_KEY = ['message-templates'] as const;

export function useMessageTemplates() {
  return useQuery({ queryKey: QUERY_KEY, queryFn: messageTemplatesService.getAll });
}

/** El servidor responde siempre con la lista completa: se muestra tal cual quedó guardada. */
function useTemplatesMutation<T>(save: (input: T) => Promise<MessageTemplates>, failure: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: save,
    onSuccess: (saved) => queryClient.setQueryData(QUERY_KEY, saved),
    onError: (error) => toast.error(getErrorMessage(error, failure)),
  });
}

export const useSyncTemplates = () => useTemplatesMutation<void>(messageTemplatesService.sync, 'No se pudieron traer de WhatsApp');
export const useUpdateTemplate = () => useTemplatesMutation(messageTemplatesService.update, 'No se pudo guardar el mensaje');
export const useReorderTemplates = () => useTemplatesMutation(messageTemplatesService.reorder, 'No se pudo cambiar el orden');

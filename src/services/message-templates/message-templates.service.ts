import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { MessageTemplates, TemplateChanges } from './message-templates.types';

const { all, sync, order, byId } = ENDPOINTS.messageTemplates;

export const messageTemplatesService = {
  getAll: () => apiClient.get<unknown, MessageTemplates>(all),
  /** Trae de WhatsApp los textos y su estado */
  sync: () => apiClient.post<unknown, MessageTemplates>(sync),
  update: ({ id, ...changes }: TemplateChanges & { id: string }) => apiClient.patch<unknown, MessageTemplates>(byId(id), changes),
  reorder: (ids: string[]) => apiClient.put<unknown, MessageTemplates>(order, { ids }),
};

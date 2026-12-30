import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { PlatformSettings, SupportSettings } from './platform-settings.types';

export const platformSettingsService = {
  getAll: () => apiClient.get<unknown, PlatformSettings>(ENDPOINTS.platformSettings.all),
  updateSupport: (whatsapp: string) =>
    apiClient.put<unknown, SupportSettings>(ENDPOINTS.platformSettings.support, { whatsapp }),
};

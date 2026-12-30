import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getErrorMessage } from '@/lib/errors';
import { platformSettingsService } from '@/services/platform-settings/platform-settings.service';
import type { PlatformSettings } from '@/services/platform-settings/platform-settings.types';

const QUERY_KEY = ['platform-settings'] as const;

export function usePlatformSettings() {
  return useQuery({ queryKey: QUERY_KEY, queryFn: platformSettingsService.getAll });
}

export function useUpdateSupport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: platformSettingsService.updateSupport,
    onSuccess: (support) => {
      queryClient.setQueryData<PlatformSettings>(QUERY_KEY, (prev) => ({ ...prev, support }));
      toast.success('Número de soporte actualizado');
    },
    onError: (error) => toast.error(getErrorMessage(error, 'No se pudo guardar el número')),
  });
}

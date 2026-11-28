import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { athletesService } from '@/services/athletes/athletes.service';
import type { AthleteIdentityUpdate, AthleteListQuery } from '@/services/athletes/athletes.types';

const keys = {
  all: ['athletes'] as const,
  list: (params?: AthleteListQuery) => ['athletes', 'list', params] as const,
  detail: (id: string) => ['athletes', 'detail', id] as const,
};

export function useAthletes(params?: AthleteListQuery) {
  return useQuery({
    queryKey: keys.list(params),
    queryFn: () => athletesService.search(params),
    placeholderData: keepPreviousData,
  });
}

export function useAthleteDetail(id: string) {
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: () => athletesService.getById(id),
    enabled: !!id,
  });
}

/** Corrección de identidad de ClubSport: devuelve el perfil actualizado. */
export function useUpdateAthleteIdentity(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: AthleteIdentityUpdate) => athletesService.updateIdentity(id, data),
    onSuccess: (detail) => {
      queryClient.setQueryData(keys.detail(detail.id), detail);
      queryClient.invalidateQueries({ queryKey: ['athletes', 'list'] });
    },
  });
}

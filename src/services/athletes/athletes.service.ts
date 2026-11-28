import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { AthleteDetail, AthleteIdentityUpdate, AthleteListQuery, AthletesPage } from './athletes.types';

export const athletesService = {
  /** Busca personas en todo ClubSport por nombre o documento */
  search: (params?: AthleteListQuery) => apiClient.get<unknown, AthletesPage>(ENDPOINTS.athletes.list, { params }),

  /** Todo sobre un deportista: datos, fichas, estadísticas, autorizaciones y cambios */
  getById: (id: string) => apiClient.get<unknown, AthleteDetail>(ENDPOINTS.athletes.byId(id)),

  /** ClubSport corrige nombre, fecha o documento con motivo (salta la corrección única) */
  updateIdentity: (id: string, data: AthleteIdentityUpdate) =>
    apiClient.patch<unknown, AthleteDetail>(ENDPOINTS.athletes.identity(id), data),
};

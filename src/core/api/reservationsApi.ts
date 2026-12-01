import { apiRequest } from './httpClient';
import type { PassengerInput, Reservation } from '@/core/types/api';

export interface CreateReservationPayload {
  flightId: string;
  passengers: PassengerInput[];
  currency?: string;
  mealPreference?: string;
  groundPrivilege?: string;
}

export const reservationsApi = {
  create: (payload: CreateReservationPayload) =>
    apiRequest<Reservation>('/reservations', { method: 'POST', body: payload }),

  listMine: () => apiRequest<Reservation[]>('/reservations'),

  getById: (reservationId: string) =>
    apiRequest<Reservation>(`/reservations/${reservationId}`),

  cancel: (reservationId: string) =>
    apiRequest<Reservation>(`/reservations/${reservationId}/cancel`, { method: 'POST' }),
};

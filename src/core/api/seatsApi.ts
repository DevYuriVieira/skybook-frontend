import { apiRequest } from './httpClient';
import type { HoldSeatsResponse, Seat } from '@/core/types/api';

export const seatsApi = {
  getSeatMap: (flightId: string) =>
    apiRequest<Seat[]>(`/flights/${flightId}/seats`),

  holdSeats: (flightId: string, seatNumbers: string[]) =>
    apiRequest<HoldSeatsResponse>(`/flights/${flightId}/seats/hold`, {
      method: 'POST',
      body: { seatNumbers },
    }),

  releaseSeats: (flightId: string, seatNumbers: string[]) =>
    apiRequest<void>(`/flights/${flightId}/seats/hold`, {
      method: 'DELETE',
      body: { seatNumbers },
    }),
};

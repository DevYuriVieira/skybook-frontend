import { apiRequest } from './httpClient';
import type { BoardingPass } from '@/core/types/api';

export interface BoardingPassVerificationResult {
  valid: boolean;
  bookingCode: string | null;
  flightNumber: string | null;
  route: string | null;
  seatNumber: string | null;
  passCode: string | null;
}

export const boardingPassesApi = {
  listMine: () => apiRequest<BoardingPass[]>('/boarding-passes'),

  listByReservation: (reservationId: string) =>
    apiRequest<BoardingPass[]>(`/boarding-passes/reservation/${reservationId}`),

  verifyQrPayload: (qrPayload: string) =>
    apiRequest<BoardingPassVerificationResult>('/boarding-passes/verify', {
      method: 'POST',
      body: { qrPayload },
    }),
};

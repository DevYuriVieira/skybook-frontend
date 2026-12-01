import { apiRequest } from './httpClient';
import type { Payment } from '@/core/types/api';

export interface ProcessPaymentPayload {
  reservationId: string;
  paymentMethodToken: string;
  simulateFailure: boolean;
}

export const paymentsApi = {
  process: (payload: ProcessPaymentPayload, idempotencyKey: string) =>
    apiRequest<Payment>('/payments', {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
      body: payload,
    }),
};

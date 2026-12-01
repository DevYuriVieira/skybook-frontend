import { beforeEach, describe, expect, it } from 'vitest';
import { PREVIEW_FLIGHTS_CATALOG } from '@/core/catalog/fleet';
import { useAuthStore } from '@/core/store/authStore';
import {
  cancelDemoReservation,
  completeDemoPayment,
  createDemoReservation,
  ensureDemoAuthSession,
  getDemoReservation,
  isDemoId,
  listDemoPasses,
  listDemoReservations,
  updateDemoProfile,
} from './demoBookingService';

describe('demoBookingService offline funnel', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    useAuthStore.getState().clearSession();
  });

  it('provisions a guest demo traveler session only when unauthenticated', () => {
    expect(useAuthStore.getState().token).toBeNull();
    ensureDemoAuthSession();
    expect(useAuthStore.getState().token).toBe('demo-guest-token');
    expect(useAuthStore.getState().user?.fullName).toBe('Skybook Explorer');
  });

  it('creates an awaiting-payment demo reservation and issues SKYBOOK-V2 passes on approval', () => {
    const flight = PREVIEW_FLIGHTS_CATALOG[0];
    const reservation = createDemoReservation({
      flight,
      cabinClass: 'BUSINESS',
      currency: 'USD',
      mealPreference: 'SEASONAL_TASTING',
      groundPrivilege: 'CHAUFFEUR_TRANSFER',
      passengers: [
        {
          seatNumber: '4A',
          fullName: 'Marina Costa',
          documentNumber: 'BR991122',
          birthDate: '1992-05-14',
          nationality: 'Brazilian',
          email: 'marina@example.com',
        },
      ],
    });

    expect(isDemoId(reservation.id)).toBe(true);
    expect(getDemoReservation(reservation.id)?.bookingCode).toBe(reservation.bookingCode);

    const declined = completeDemoPayment(reservation.id, true, 'idem-decline');
    expect(declined.status).toBe('FAILED');
    expect(listDemoPasses(reservation.id)).toHaveLength(0);

    const approved = completeDemoPayment(reservation.id, false, 'idem-approve');
    expect(approved.status).toBe('SUCCEEDED');

    const passes = listDemoPasses(reservation.id);
    expect(passes).toHaveLength(1);
    expect(passes[0].seatNumber).toBe('4A');
    expect(passes[0].passengerName).toBe('Marina Costa');
    expect(passes[0].qrPayload.startsWith('SKYBOOK-V2|')).toBe(true);
    expect(getDemoReservation(reservation.id)?.status).toBe('CONFIRMED');

    expect(listDemoReservations()).toHaveLength(1);
    const cancelled = cancelDemoReservation(reservation.id);
    expect(cancelled.status).toBe('CANCELLED');
    expect(listDemoPasses(reservation.id)).toHaveLength(0);

    const updatedProfile = updateDemoProfile({ fullName: 'Marina Silva', phone: '+55 11 99999-0000' });
    expect(updatedProfile.fullName).toBe('Marina Silva');
    expect(useAuthStore.getState().user?.phone).toBe('+55 11 99999-0000');
  });
});

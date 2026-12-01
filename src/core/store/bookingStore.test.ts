import { beforeEach, describe, expect, it } from 'vitest';
import { useBookingStore } from './bookingStore';

describe('bookingStore persistence & hold hygiene', () => {
  beforeEach(() => {
    useBookingStore.getState().resetBooking();
    window.sessionStorage.clear();
  });

  it('clears expired hold timestamps automatically and resets seats on flight switch', () => {
    const pastIso = new Date(Date.now() - 60_000).toISOString();
    useBookingStore.getState().setFlightContext('flight-1', 'BUSINESS', 2);
    useBookingStore.getState().setSelectedSeats(['4A', '4C'], pastIso, ['4A', '4C']);

    useBookingStore.getState().clearExpiredHold();
    expect(useBookingStore.getState().holdExpiresAt).toBeNull();
    expect(useBookingStore.getState().heldSeats).toEqual([]);

    useBookingStore.getState().setFlightContext('flight-2', 'FIRST', 1);
    expect(useBookingStore.getState().flightId).toBe('flight-2');
    expect(useBookingStore.getState().selectedSeats).toEqual([]);
  });
});

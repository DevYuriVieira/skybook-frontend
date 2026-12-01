import { beforeEach, describe, expect, it, vi } from 'vitest';
import { authApi } from './authApi';
import { boardingPassesApi } from './boardingPassesApi';
import { currencyApi } from './currencyApi';
import { flightsApi } from './flightsApi';
import { apiRequest } from './httpClient';
import { paymentsApi } from './paymentsApi';
import { reservationsApi } from './reservationsApi';
import { seatsApi } from './seatsApi';

vi.mock('./httpClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./httpClient')>();
  return {
    ...actual,
    apiRequest: vi.fn().mockResolvedValue({}),
  };
});

describe('API client modules HTTP contract tests', () => {
  const mockedRequest = vi.mocked(apiRequest);

  beforeEach(() => {
    mockedRequest.mockClear();
  });

  it('sends expected auth and profile endpoints and methods', async () => {
    await authApi.register({ email: 'a@skybook.io', password: 'Password123', fullName: 'Ana' });
    expect(mockedRequest).toHaveBeenCalledWith('/auth/register', {
      method: 'POST',
      body: { email: 'a@skybook.io', password: 'Password123', fullName: 'Ana' },
    });

    await authApi.login({ email: 'a@skybook.io', password: 'Password123' });
    expect(mockedRequest).toHaveBeenCalledWith('/auth/login', {
      method: 'POST',
      body: { email: 'a@skybook.io', password: 'Password123' },
    });

    await authApi.getProfile();
    expect(mockedRequest).toHaveBeenCalledWith('/users/me');

    await authApi.updateProfile({ fullName: 'Ana VIP', phone: '+55119999' });
    expect(mockedRequest).toHaveBeenCalledWith('/users/me', {
      method: 'PUT',
      body: { fullName: 'Ana VIP', phone: '+55119999' },
    });
  });

  it('builds flight search query parameters, defaults page/size, and fetches airport/currency endpoints', async () => {
    const controller = new AbortController();
    await flightsApi.listAirports('doha', controller.signal);
    expect(mockedRequest).toHaveBeenCalledWith('/airports', {
      query: { q: 'doha' },
      signal: controller.signal,
    });

    await flightsApi.searchFlights(
      { origin: 'DXB', destination: 'LAX', cabinClass: 'BUSINESS', passengers: 2, maxStops: 0 },
      controller.signal
    );
    expect(mockedRequest).toHaveBeenCalledWith('/flights', {
      signal: controller.signal,
      query: {
        origin: 'DXB',
        destination: 'LAX',
        departureDate: undefined,
        cabinClass: 'BUSINESS',
        passengers: 2,
        maxPrice: undefined,
        maxDurationMinutes: undefined,
        airlineCode: undefined,
        maxStops: 0,
        sortBy: undefined,
        page: 0,
        size: 10,
      },
    });

    await flightsApi.getFlight('flight-1', 'FIRST');
    expect(mockedRequest).toHaveBeenCalledWith('/flights/flight-1', {
      query: { cabinClass: 'FIRST' },
      signal: undefined,
    });

    await currencyApi.getRates(controller.signal);
    expect(mockedRequest).toHaveBeenCalledWith('/currencies/rates', { signal: controller.signal });
  });

  it('forwards seat hold/release, reservation, idempotent payment, and boarding-pass contracts', async () => {
    await seatsApi.getSeatMap('f-9');
    expect(mockedRequest).toHaveBeenCalledWith('/flights/f-9/seats');

    await seatsApi.holdSeats('f-9', ['1A', '1K']);
    expect(mockedRequest).toHaveBeenCalledWith('/flights/f-9/seats/hold', {
      method: 'POST',
      body: { seatNumbers: ['1A', '1K'] },
    });

    await seatsApi.releaseSeats('f-9', ['1A']);
    expect(mockedRequest).toHaveBeenCalledWith('/flights/f-9/seats/hold', {
      method: 'DELETE',
      body: { seatNumbers: ['1A'] },
    });

    await reservationsApi.create({ flightId: 'f-9', passengers: [], currency: 'BRL' });
    expect(mockedRequest).toHaveBeenCalledWith('/reservations', {
      method: 'POST',
      body: { flightId: 'f-9', passengers: [], currency: 'BRL' },
    });
    await reservationsApi.listMine();
    expect(mockedRequest).toHaveBeenCalledWith('/reservations');
    await reservationsApi.getById('r-1');
    expect(mockedRequest).toHaveBeenCalledWith('/reservations/r-1');
    await reservationsApi.cancel('r-1');
    expect(mockedRequest).toHaveBeenCalledWith('/reservations/r-1/cancel', { method: 'POST' });

    await paymentsApi.process(
      { reservationId: 'r-1', paymentMethodToken: 'tok_visa', simulateFailure: false },
      'idem-pay-99'
    );
    expect(mockedRequest).toHaveBeenCalledWith('/payments', {
      method: 'POST',
      headers: { 'Idempotency-Key': 'idem-pay-99' },
      body: { reservationId: 'r-1', paymentMethodToken: 'tok_visa', simulateFailure: false },
    });

    await boardingPassesApi.listMine();
    expect(mockedRequest).toHaveBeenCalledWith('/boarding-passes');
    await boardingPassesApi.listByReservation('r-1');
    expect(mockedRequest).toHaveBeenCalledWith('/boarding-passes/reservation/r-1');
    await boardingPassesApi.verifyQrPayload('SKYBOOK-V2|PNR');
    expect(mockedRequest).toHaveBeenCalledWith('/boarding-passes/verify', {
      method: 'POST',
      body: { qrPayload: 'SKYBOOK-V2|PNR' },
    });
  });
});

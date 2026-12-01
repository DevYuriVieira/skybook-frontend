import { describe, expect, it } from 'vitest';
import { passengerItemSchema, passengersFormSchema } from './passengers.schema';

function makePassenger(seatNumber: string, overrides: Partial<Record<string, string>> = {}) {
  return {
    seatNumber,
    fullName: 'Claire Laurent',
    documentNumber: 'FR99887766',
    birthDate: '1992-05-14',
    nationality: 'France',
    email: 'claire@skybook.io',
    ...overrides,
  };
}

describe('Passengers Zod schemas white-box boundary tests', () => {
  it('accepts valid passenger items including empty optional email string', () => {
    expect(passengerItemSchema.safeParse(makePassenger('12A')).success).toBe(true);
    expect(passengerItemSchema.safeParse(makePassenger('12A', { email: '' })).success).toBe(true);
  });

  it('rejects future birthDate, malformed dates, short documents, and invalid emails', () => {
    const invalidPayloads = [
      makePassenger(''),
      makePassenger('12A', { fullName: 'C' }),
      makePassenger('12A', { documentNumber: '123' }),
      makePassenger('12A', { documentNumber: 'D'.repeat(51) }),
      makePassenger('12A', { birthDate: 'not-a-date' }),
      makePassenger('12A', { birthDate: '2099-01-01' }),
      makePassenger('12A', { nationality: 'F' }),
      makePassenger('12A', { email: 'invalid-email' }),
    ];

    for (const payload of invalidPayloads) {
      expect(passengerItemSchema.safeParse(payload).success).toBe(false);
    }
  });

  it('enforces 1 to 6 passengers on passengersFormSchema', () => {
    expect(passengersFormSchema.safeParse({ passengers: [] }).success).toBe(false);

    const sixPassengers = ['1A', '1B', '2A', '2B', '3A', '3B'].map((seat) => makePassenger(seat));
    expect(passengersFormSchema.safeParse({ passengers: sixPassengers }).success).toBe(true);

    const sevenPassengers = [...sixPassengers, makePassenger('4A')];
    expect(passengersFormSchema.safeParse({ passengers: sevenPassengers }).success).toBe(false);
  });
});

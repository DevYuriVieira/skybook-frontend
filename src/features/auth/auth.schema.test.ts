import { describe, expect, it } from 'vitest';
import { loginSchema, registerSchema } from './auth.schema';

describe('Auth Zod schemas white-box boundary tests', () => {
  it('accepts valid login credentials and rejects malformed emails or empty passwords', () => {
    expect(loginSchema.safeParse({ email: 'traveler@skybook.io', password: 'secret' }).success).toBe(true);

    const invalidCases = [
      { email: 'not-an-email', password: 'secret' },
      { email: '', password: 'secret' },
      { email: 'traveler@skybook.io', password: '' },
    ];
    for (const payload of invalidCases) {
      expect(loginSchema.safeParse(payload).success).toBe(false);
    }
  });

  it('enforces registerSchema length bounds on fullName, password, email, and optional phone', () => {
    expect(
      registerSchema.safeParse({
        fullName: 'Elena Vance',
        email: 'elena@skybook.io',
        password: 'Password123',
      }).success
    ).toBe(true);

    expect(
      registerSchema.safeParse({
        fullName: 'El',
        email: 'el@skybook.io',
        phone: '+55 11 99999-0000',
        password: 'P'.repeat(100),
      }).success
    ).toBe(true);

    expect(
      registerSchema.safeParse({
        fullName: 'A',
        email: 'el@skybook.io',
        password: 'Password123',
      }).success
    ).toBe(false);

    expect(
      registerSchema.safeParse({
        fullName: 'A'.repeat(151),
        email: 'el@skybook.io',
        password: 'Password123',
      }).success
    ).toBe(false);

    expect(
      registerSchema.safeParse({
        fullName: 'Elena Vance',
        email: 'el@skybook.io',
        password: '1234567',
      }).success
    ).toBe(false);

    expect(
      registerSchema.safeParse({
        fullName: 'Elena Vance',
        email: 'el@skybook.io',
        password: 'P'.repeat(101),
      }).success
    ).toBe(false);

    expect(
      registerSchema.safeParse({
        fullName: 'Elena Vance',
        email: 'el@skybook.io',
        phone: '1'.repeat(41),
        password: 'Password123',
      }).success
    ).toBe(false);
  });
});

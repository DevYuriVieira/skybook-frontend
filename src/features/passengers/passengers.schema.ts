import { z } from 'zod';

export const passengerItemSchema = z.object({
  seatNumber: z.string().min(1),
  fullName: z.string().min(2, 'Full name is required').max(150),
  documentNumber: z.string().min(4, 'Passport / Document number is required').max(50),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format')
    .refine((val) => new Date(val).getTime() < Date.now(), 'Birth date must be in the past'),
  nationality: z.string().min(2, 'Nationality is required').max(60),
  email: z.string().email('Enter a valid email').or(z.literal('')).optional(),
});

export const passengersFormSchema = z.object({
  passengers: z.array(passengerItemSchema).min(1).max(6),
});

export type PassengersFormValues = z.infer<typeof passengersFormSchema>;

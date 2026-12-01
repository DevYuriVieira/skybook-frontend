import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(150),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().max(40).optional(),
  password: z.string().min(8, 'Password must be at least 8 characters').max(100),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;

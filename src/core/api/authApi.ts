import { apiRequest } from './httpClient';
import type { AuthResponse, UserProfile } from '@/core/types/api';

export interface RegisterPayload {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UpdateProfilePayload {
  fullName: string;
  phone?: string;
}

export const authApi = {
  register: (payload: RegisterPayload) =>
    apiRequest<AuthResponse>('/auth/register', { method: 'POST', body: payload }),

  login: (payload: LoginPayload) =>
    apiRequest<AuthResponse>('/auth/login', { method: 'POST', body: payload }),

  getProfile: () => apiRequest<UserProfile>('/users/me'),

  updateProfile: (payload: UpdateProfilePayload) =>
    apiRequest<UserProfile>('/users/me', { method: 'PUT', body: payload }),
};

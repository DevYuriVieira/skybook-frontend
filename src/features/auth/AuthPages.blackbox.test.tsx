import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { act } from 'react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { authApi } from '@/core/api/authApi';
import { ApiClientError } from '@/core/api/httpClient';
import { useLocaleStore } from '@/core/i18n/localeStore';
import { useAuthStore } from '@/core/store/authStore';
import { tokens } from '@/shared/theme/tokens';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';
import { RequireAuth } from './RequireAuth';

vi.mock('@/core/api/authApi', () => ({
  authApi: {
    login: vi.fn(),
    register: vi.fn(),
    getProfile: vi.fn(),
    updateProfile: vi.fn(),
  },
}));

function LoginStateEcho() {
  const location = useLocation();
  const state = location.state as { from?: string } | null;
  return <div data-testid="login-redirect-from">{state?.from ?? 'none'}</div>;
}

function renderWithAppProviders(ui: React.ReactNode, initialEntries: string[] = ['/']) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
      mutations: { retry: false, gcTime: 0 },
    },
  });
  return render(
    <ThemeProvider theme={tokens}>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

describe('Auth pages and RequireAuth black-box UI suite', () => {
  const mockedLogin = vi.mocked(authApi.login);
  const mockedRegister = vi.mocked(authApi.register);

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    useAuthStore.getState().clearSession();
    useLocaleStore.getState().setLocale('en');
  });

  it('redirects unauthenticated RequireAuth traffic to /auth/login preserving origin path', () => {
    renderWithAppProviders(
      <Routes>
        <Route path="/auth/login" element={<LoginStateEcho />} />
        <Route
          path="/passengers"
          element={
            <RequireAuth>
              <div>Protected Passengers Content</div>
            </RequireAuth>
          }
        />
      </Routes>,
      ['/passengers?step=2']
    );

    expect(screen.getByTestId('login-redirect-from')).toHaveTextContent('/passengers?step=2');
    expect(screen.queryByText('Protected Passengers Content')).not.toBeInTheDocument();

    cleanup();
    useAuthStore.getState().setSession('jwt-ok', {
      id: 'u1',
      email: 'vip@skybook.io',
      fullName: 'VIP Traveler',
      phone: null,
      role: 'CUSTOMER',
      createdAt: '2026-01-01T00:00:00Z',
    });

    renderWithAppProviders(
      <Routes>
        <Route path="/auth/login" element={<LoginStateEcho />} />
        <Route
          path="/passengers"
          element={
            <RequireAuth>
              <div>Protected Passengers Content</div>
            </RequireAuth>
          }
        />
      </Routes>,
      ['/passengers']
    );
    expect(screen.getByText('Protected Passengers Content')).toBeInTheDocument();
  });

  it('validates LoginPage fields, handles ApiClientError vs generic error, and stores session on success', async () => {
    renderWithAppProviders(
      <Routes>
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/" element={<div>Home Dashboard</div>} />
      </Routes>,
      ['/auth/login']
    );

    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(await screen.findAllByRole('alert')).toHaveLength(2);
    expect(mockedLogin).not.toHaveBeenCalled();

    mockedLogin.mockRejectedValueOnce(new ApiClientError(401, 'INVALID_CREDENTIALS', 'Invalid credentials'));
    fireEvent.input(screen.getByLabelText('Email'), { target: { value: 'ana@skybook.io' } });
    fireEvent.input(screen.getByLabelText('Password'), { target: { value: 'WrongPass1!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(await screen.findByText('Invalid credentials')).toBeInTheDocument();

    act(() => {
      useLocaleStore.getState().setLocale('pt');
    });
    mockedLogin.mockRejectedValueOnce(new Error('Network offline'));
    fireEvent.click(await screen.findByRole('button', { name: 'Entrar' }));
    expect(await screen.findByText('Não foi possível entrar no momento')).toBeInTheDocument();

    act(() => {
      useLocaleStore.getState().setLocale('en');
    });
    mockedLogin.mockResolvedValueOnce({
      accessToken: 'jwt-live-1',
      tokenType: 'Bearer',
      expiresInSeconds: 3600,
      user: {
        id: 'u1',
        email: 'ana@skybook.io',
        fullName: 'Ana Silva',
        phone: null,
        role: 'CUSTOMER',
        createdAt: '2026-01-01T00:00:00Z',
      },
    });
    fireEvent.click(await screen.findByRole('button', { name: 'Sign In' }));

    await waitFor(() => {
      expect(useAuthStore.getState().token).toBe('jwt-live-1');
    });
    expect(await screen.findByText('Home Dashboard')).toBeInTheDocument();
  });

  it('validates RegisterPage inputs, displays API conflict error, and creates session on success', async () => {
    renderWithAppProviders(
      <Routes>
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/" element={<div>Registered Home</div>} />
      </Routes>,
      ['/auth/register']
    );

    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));
    expect(await screen.findAllByRole('alert')).toHaveLength(3);

    mockedRegister.mockRejectedValueOnce(new ApiClientError(409, 'EMAIL_EXISTS', 'Account already exists'));
    fireEvent.input(screen.getByLabelText('Full Name'), { target: { value: 'Elena Vance' } });
    fireEvent.input(screen.getByLabelText('Email'), { target: { value: 'elena@skybook.io' } });
    fireEvent.input(screen.getByLabelText('Password'), { target: { value: 'StrongPassword1!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));
    expect(await screen.findByText('Account already exists')).toBeInTheDocument();

    mockedRegister.mockResolvedValueOnce({
      accessToken: 'jwt-reg-2',
      tokenType: 'Bearer',
      expiresInSeconds: 3600,
      user: {
        id: 'u2',
        email: 'elena@skybook.io',
        fullName: 'Elena Vance',
        phone: null,
        role: 'CUSTOMER',
        createdAt: '2026-01-01T00:00:00Z',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));

    await waitFor(() => {
      expect(useAuthStore.getState().token).toBe('jwt-reg-2');
    });
    expect(await screen.findByText('Registered Home')).toBeInTheDocument();
  });

  it('supports password toggle, live strength meter + 3D pass customization, and instant demo login', async () => {
    renderWithAppProviders(
      <Routes>
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/" element={<div>Demo Logged In Home</div>} />
      </Routes>,
      ['/auth/register']
    );

    const passwordInput = screen.getByLabelText('Password') as HTMLInputElement;
    expect(passwordInput.type).toBe('password');
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(passwordInput.type).toBe('text');

    fireEvent.input(screen.getByLabelText('Full Name'), { target: { value: 'Carlos Andrade' } });
    expect(screen.getByTestId('auth-live-card-holder')).toHaveTextContent('CARLOS ANDRADE');

    fireEvent.input(passwordInput, { target: { value: 'Horizon#2026' } });
    expect(screen.getByText('Vault Grade')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'First' }));
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: /Instant Demo Member Access/i }));
    await waitFor(() => {
      expect(useAuthStore.getState().token).toBe('demo-horizon-token');
      expect(useAuthStore.getState().user?.fullName).toBe('Carlos Andrade');
    });
    expect(await screen.findByText('Demo Logged In Home')).toBeInTheDocument();
  });
});

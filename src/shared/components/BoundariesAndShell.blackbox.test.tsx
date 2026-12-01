import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { useLocaleStore } from '@/core/i18n/localeStore';
import { useAuthStore } from '@/core/store/authStore';
import { useCurrencyStore } from '@/core/store/currencyStore';
import { useThemeStore } from '@/core/store/themeStore';
import { useToastStore } from '@/core/store/toastStore';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { tokens } from '@/shared/theme/tokens';
import { AppErrorBoundary } from './AppErrorBoundary';
import { Navbar } from './Navbar';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function ThrowingComponent({ message }: { message: string }): React.ReactNode {
  throw new Error(message);
}

function renderWithRouter(ui: React.ReactNode, initialEntries: string[] = ['/']) {
  return render(
    <ThemeProvider theme={tokens}>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </ThemeProvider>
  );
}

describe('AppErrorBoundary, WebGLErrorBoundary, NotFoundPage & Navbar black-box tests', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    useAuthStore.getState().clearSession();
    useLocaleStore.getState().setLocale('en');
    useCurrencyStore.getState().setCurrency('USD');
    useThemeStore.getState().setPreference('light');
    for (const item of useToastStore.getState().toasts) {
      useToastStore.getState().dismiss(item.id);
    }
  });

  it('captures uncaught UI exceptions inside AppErrorBoundary and WebGLErrorBoundary', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    renderWithRouter(
      <AppErrorBoundary>
        <ThrowingComponent message="Boom in itinerary" />
      </AppErrorBoundary>
    );
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/Ref: Boom in itinerary/i)).toBeInTheDocument();

    renderWithRouter(
      <WebGLErrorBoundary fallback={<div>2D Deck Fallback</div>}>
        <ThrowingComponent message="WebGL lost context" />
      </WebGLErrorBoundary>
    );
    expect(screen.getByText('2D Deck Fallback')).toBeInTheDocument();
  });

  it('renders NotFoundPage and navigates back home when requested', () => {
    renderWithRouter(
      <Routes>
        <Route path="/missing" element={<NotFoundPage />} />
        <Route path="/" element={<div>Skybook Landing Home</div>} />
      </Routes>,
      ['/missing']
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/This route is not on our manifest/i);
    fireEvent.click(screen.getByRole('button', { name: /Return to Skybook Home/i }));
    expect(screen.getByText('Skybook Landing Home')).toBeInTheDocument();
  });

  it('switches language, currency, and theme and handles signed-in Sign Out flow in Navbar', () => {
    useAuthStore.getState().setSession('jwt-nav', {
      id: 'u1',
      email: 'sophie@skybook.io',
      fullName: 'Sophie Dubois',
      phone: null,
      role: 'CUSTOMER',
      createdAt: '2026-01-01T00:00:00Z',
    });

    renderWithRouter(<Navbar heroOverlay />);

    fireEvent.click(screen.getAllByRole('button', { name: 'Português' })[0]);
    expect(useLocaleStore.getState().locale).toBe('pt');

    fireEvent.click(screen.getAllByRole('button', { name: 'Currency BRL' })[0]);
    expect(useCurrencyStore.getState().currency).toBe('BRL');

    fireEvent.click(screen.getAllByRole('button', { name: /Ativar tema escuro/i })[0]);
    expect(useThemeStore.getState().mode).toBe('dark');

    fireEvent.click(screen.getByRole('button', { name: /Abrir menu de navegação/i, hidden: true }));
    expect(screen.getByRole('dialog', { name: /Navegação móvel/i })).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /Sair/i, hidden: true })[0]);
    expect(useAuthStore.getState().token).toBeNull();
    expect(useToastStore.getState().toasts.some((item) => item.title.includes('Sessão encerrada'))).toBe(true);
  });
});

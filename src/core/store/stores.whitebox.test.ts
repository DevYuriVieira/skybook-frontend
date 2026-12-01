import { afterEach, describe, expect, it, vi } from 'vitest';
import { useLocaleStore } from '@/core/i18n/localeStore';
import { useAuthStore } from './authStore';
import { useThemeStore } from './themeStore';
import { toast, useToastStore } from './toastStore';

const SAMPLE_USER = {
  id: 'u-001',
  email: 'traveler@skybook.io',
  fullName: 'Marina Souza',
  phone: '+5511999990000',
  role: 'CUSTOMER',
  createdAt: '2026-01-01T00:00:00Z',
};

describe('Core Zustand stores white-box behavioral suite', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    useAuthStore.getState().clearSession();
    useThemeStore.getState().setPreference('light');
    useLocaleStore.getState().setLocale('en');
    for (const item of useToastStore.getState().toasts) {
      useToastStore.getState().dismiss(item.id);
    }
    window.localStorage.clear();
  });

  it('manages auth session lifecycle and profile updates cleanly', () => {
    useAuthStore.getState().setSession('jwt-token-abc', SAMPLE_USER);
    expect(useAuthStore.getState().token).toBe('jwt-token-abc');
    expect(useAuthStore.getState().user?.fullName).toBe('Marina Souza');

    const updated = { ...SAMPLE_USER, fullName: 'Marina S. Oliveira' };
    useAuthStore.getState().updateUser(updated);
    expect(useAuthStore.getState().user?.fullName).toBe('Marina S. Oliveira');

    useAuthStore.getState().clearSession();
    expect(useAuthStore.getState().token).toBeNull();
    expect(useAuthStore.getState().user).toBeNull();
  });

  it('handles theme preferences, toggles, localStorage persistence, and system theme sync', () => {
    useThemeStore.getState().setTheme('dark');
    expect(useThemeStore.getState().mode).toBe('dark');
    expect(window.localStorage.getItem('skybook_theme')).toBe('dark');

    useThemeStore.getState().toggleTheme();
    expect(useThemeStore.getState().mode).toBe('light');

    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query === '(prefers-color-scheme: dark)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    // Explicit preference ignores system dark sync
    useThemeStore.getState().setPreference('light');
    useThemeStore.getState().syncSystemTheme();
    expect(useThemeStore.getState().mode).toBe('light');

    // System preference tracks matchMedia
    useThemeStore.getState().setPreference('system');
    expect(useThemeStore.getState().mode).toBe('dark');
    useThemeStore.getState().syncSystemTheme();
    expect(useThemeStore.getState().mode).toBe('dark');
  });

  it('caps toast queue to 4 items, supports manual dismiss, and auto-expires via timer', () => {
    vi.useFakeTimers();

    toast.info('One');
    toast.success('Two');
    toast.warning('Three');
    toast.danger('Four');
    const fifthId = toast.info('Five');

    const active = useToastStore.getState().toasts;
    expect(active).toHaveLength(4);
    expect(active.some((t) => t.title === 'One')).toBe(false);
    expect(active[3]?.id).toBe(fifthId);

    useToastStore.getState().dismiss(fifthId);
    expect(useToastStore.getState().toasts).toHaveLength(3);

    vi.advanceTimersByTime(6500);
    expect(useToastStore.getState().toasts).toHaveLength(0);
  });

  it('persists and toggles locale cleanly between en and pt', () => {
    useLocaleStore.getState().setLocale('pt');
    expect(useLocaleStore.getState().locale).toBe('pt');
    expect(window.localStorage.getItem('skybook_locale')).toBe('pt');

    useLocaleStore.getState().toggleLocale();
    expect(useLocaleStore.getState().locale).toBe('en');
    expect(window.localStorage.getItem('skybook_locale')).toBe('en');
  });
});

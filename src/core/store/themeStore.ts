import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark';
export type ThemePreference = ThemeMode | 'system';

const STORAGE_KEY = 'skybook_theme';

function getSystemMode(): ThemeMode {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readInitialPreference(): ThemePreference {
  if (typeof window === 'undefined') {
    return 'system';
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'light' || saved === 'dark' || saved === 'system') {
    return saved;
  }
  return 'system';
}

function resolveMode(preference: ThemePreference): ThemeMode {
  return preference === 'system' ? getSystemMode() : preference;
}

interface ThemeState {
  preference: ThemePreference;
  mode: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  setPreference: (preference: ThemePreference) => void;
  toggleTheme: () => void;
  syncSystemTheme: () => void;
}

const initialPreference = readInitialPreference();

export const useThemeStore = create<ThemeState>((set) => ({
  preference: initialPreference,
  mode: resolveMode(initialPreference),
  setTheme: (mode) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, mode);
    }
    set({ preference: mode, mode });
  },
  setPreference: (preference) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, preference);
    }
    set({ preference, mode: resolveMode(preference) });
  },
  toggleTheme: () =>
    set((state) => {
      const next: ThemeMode = state.mode === 'light' ? 'dark' : 'light';
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_KEY, next);
      }
      return { preference: next, mode: next };
    }),
  syncSystemTheme: () =>
    set((state) => {
      if (state.preference !== 'system') {
        return state;
      }
      const nextMode = getSystemMode();
      return nextMode === state.mode ? state : { mode: nextMode };
    }),
}));

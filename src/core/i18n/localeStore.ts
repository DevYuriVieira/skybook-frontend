import { create } from 'zustand';

export type Locale = 'en' | 'pt';

const STORAGE_KEY = 'skybook_locale';

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt') {
      return saved;
    }
    const navLang = window.navigator?.language?.toLowerCase() ?? '';
    if (navLang.startsWith('pt')) {
      return 'pt';
    }
  } catch {
    // Fallback to English if storage is restricted
  }
  return 'en';
}

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: detectInitialLocale(),
  setLocale: (locale) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, locale);
      } catch {
        // Ignore storage write errors
      }
    }
    set({ locale });
  },
  toggleLocale: () =>
    set((state) => {
      const next: Locale = state.locale === 'en' ? 'pt' : 'en';
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore storage write errors
        }
      }
      return { locale: next };
    }),
}));

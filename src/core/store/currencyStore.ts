import { create } from 'zustand';

export type DisplayCurrency = 'USD' | 'BRL' | 'EUR';

const STORAGE_KEY = 'skybook_currency';

const DEFAULT_RATES: Record<DisplayCurrency, number> = {
  USD: 1,
  BRL: 5.15,
  EUR: 0.92,
};

function detectInitialCurrency(): DisplayCurrency {
  if (typeof window === 'undefined') {
    return 'USD';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'USD' || saved === 'BRL' || saved === 'EUR') {
      return saved;
    }
  } catch {
    // Fallback to USD
  }
  return 'USD';
}

export function convertFromUsd(
  amountUsd: number,
  target: DisplayCurrency,
  customRates?: Partial<Record<DisplayCurrency, number>>
): number {
  const activeRates = customRates ?? useCurrencyStore.getState().rates;
  const rate = activeRates[target] ?? DEFAULT_RATES[target] ?? 1;
  return Math.round(amountUsd * rate);
}

export function formatExactCurrency(
  amount: number,
  currencyCode = 'USD',
  locale: 'en' | 'pt' = 'en'
): string {
  const intlLocale = locale === 'pt' ? 'pt-BR' : 'en-US';
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: currencyCode || 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatConvertedPrice(
  amountUsd: number,
  target: DisplayCurrency,
  locale: 'en' | 'pt' = 'en',
  customRates?: Partial<Record<DisplayCurrency, number>>
): string {
  const converted = convertFromUsd(amountUsd, target, customRates);
  return formatExactCurrency(converted, target, locale);
}

interface CurrencyState {
  currency: DisplayCurrency;
  rates: Record<DisplayCurrency, number>;
  ratesSource: 'default' | 'live';
  setCurrency: (currency: DisplayCurrency) => void;
  syncRates: (remoteRates: Record<string, number>) => void;
}

export const useCurrencyStore = create<CurrencyState>((set) => ({
  currency: detectInitialCurrency(),
  rates: { ...DEFAULT_RATES },
  ratesSource: 'default',
  setCurrency: (currency) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, currency);
      } catch {
        // Ignore storage write errors
      }
    }
    set({ currency });
  },
  syncRates: (remoteRates) =>
    set((state) => ({
      rates: {
        USD: typeof remoteRates.USD === 'number' && remoteRates.USD > 0 ? remoteRates.USD : state.rates.USD,
        BRL: typeof remoteRates.BRL === 'number' && remoteRates.BRL > 0 ? remoteRates.BRL : state.rates.BRL,
        EUR: typeof remoteRates.EUR === 'number' && remoteRates.EUR > 0 ? remoteRates.EUR : state.rates.EUR,
      },
      ratesSource: 'live',
    })),
}));

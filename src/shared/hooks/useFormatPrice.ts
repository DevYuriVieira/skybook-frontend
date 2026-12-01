import { useCallback } from 'react';
import { useLocaleStore } from '@/core/i18n/localeStore';
import {
  formatConvertedPrice,
  formatExactCurrency,
  useCurrencyStore,
} from '@/core/store/currencyStore';

export function useFormatPrice() {
  const currency = useCurrencyStore((s) => s.currency);
  const rates = useCurrencyStore((s) => s.rates);
  const ratesSource = useCurrencyStore((s) => s.ratesSource);
  const setCurrency = useCurrencyStore((s) => s.setCurrency);
  const locale = useLocaleStore((s) => s.locale);

  const formatPrice = useCallback(
    (amountUsd: number) => formatConvertedPrice(amountUsd, currency, locale, rates),
    [currency, locale, rates]
  );

  const formatExact = useCallback(
    (amount: number, currencyCode = 'USD') => formatExactCurrency(amount, currencyCode, locale),
    [locale]
  );

  return { currency, ratesSource, setCurrency, formatPrice, formatExact };
}

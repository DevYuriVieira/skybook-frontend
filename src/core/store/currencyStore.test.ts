import { beforeEach, describe, expect, it } from 'vitest';
import { convertFromUsd, formatConvertedPrice, useCurrencyStore } from './currencyStore';

describe('currencyStore', () => {
  beforeEach(() => {
    useCurrencyStore.getState().setCurrency('USD');
  });

  it('converts USD base fares accurately across USD, BRL, and EUR', () => {
    expect(convertFromUsd(1000, 'USD')).toBe(1000);
    expect(convertFromUsd(1000, 'BRL')).toBe(5150);
    expect(convertFromUsd(1000, 'EUR')).toBe(920);
  });

  it('formats localized converted currencies and updates store state', () => {
    expect(formatConvertedPrice(1180, 'USD', 'en')).toBe('$1,180');
    expect(formatConvertedPrice(1000, 'BRL', 'pt')).toMatch(/5\.150/);

    useCurrencyStore.getState().setCurrency('EUR');
    expect(useCurrencyStore.getState().currency).toBe('EUR');
  });
});

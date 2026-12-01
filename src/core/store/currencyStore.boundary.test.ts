import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { convertFromUsd, formatExactCurrency, useCurrencyStore } from './currencyStore';

describe('currencyStore boundary & exact-settlement guards', () => {
  beforeEach(() => {
    useCurrencyStore.setState({
      currency: 'USD',
      rates: { USD: 1, BRL: 5.15, EUR: 0.92 },
      ratesSource: 'default',
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('converts catalog USD estimates and rejects invalid remote rates', () => {
    expect(convertFromUsd(1000, 'BRL')).toBe(5150);
    expect(convertFromUsd(1000, 'EUR')).toBe(920);

    useCurrencyStore.getState().syncRates({
      USD: 1,
      BRL: 5.4,
      EUR: -2,
    });

    const state = useCurrencyStore.getState();
    expect(state.ratesSource).toBe('live');
    expect(state.rates.BRL).toBe(5.4);
    expect(state.rates.EUR).toBe(0.92);
    expect(convertFromUsd(1000, 'BRL')).toBe(5400);
  });

  it('formats already-settled backend currency totals via formatExactCurrency without double conversion', () => {
    useCurrencyStore.getState().syncRates({ BRL: 5.5 });
    useCurrencyStore.getState().setCurrency('BRL');

    const settledBrlFormatted = formatExactCurrency(19828, 'BRL', 'en');
    expect(settledBrlFormatted).toContain('19,828');

    const settledEurFormatted = formatExactCurrency(3542, 'EUR', 'pt');
    expect(settledEurFormatted).toContain('3.542');
  });

  it('handles localStorage persistence errors safely', () => {
    const spySetItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    expect(() => useCurrencyStore.getState().setCurrency('EUR')).not.toThrow();
    expect(useCurrencyStore.getState().currency).toBe('EUR');
    expect(spySetItem).toHaveBeenCalledWith('skybook_currency', 'EUR');
  });
});

import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { useLocaleStore } from '@/core/i18n/localeStore';
import { useCurrencyStore } from '@/core/store/currencyStore';
import { useCountdown } from '@/shared/hooks/useCountdown';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { useFormatPrice } from '@/shared/hooks/useFormatPrice';
import { useRovingTabIndex } from '@/shared/hooks/useRovingTabIndex';
import { useWebGLSupport } from '@/shared/hooks/useWebGLSupport';
import { estimateSeatFare } from '@/shared/utils/fareEstimate';
import {
  formatCabinLabel,
  formatCurrency,
  formatDateShort,
  formatDuration,
  formatFeatureLabel,
  formatTimeUtc,
} from '@/shared/utils/formatters';

function RovingHarness({ orientation = 'horizontal' }: { orientation?: 'horizontal' | 'vertical' }) {
  const items = ['A', 'B', 'C'] as const;
  const [activeIndex, setActiveIndex] = useState(0);
  const { getTabProps } = useRovingTabIndex({
    items,
    activeIndex,
    onSelect: (index) => setActiveIndex(index),
    orientation,
  });
  return (
    <div role="tablist" data-testid="active-index" data-active={activeIndex}>
      {items.map((label, idx) => (
        <button key={label} type="button" {...getTabProps(idx)}>
          {label}
        </button>
      ))}
    </div>
  );
}

describe('Shared utilities & React hooks white-box suite', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    useLocaleStore.getState().setLocale('en');
    useCurrencyStore.getState().setCurrency('USD');
  });

  it('computes cabin fare estimates and formats durations, dates, cabins, and features', () => {
    expect(estimateSeatFare(1000, 'ECONOMY', 0)).toBe(1000);
    expect(estimateSeatFare(1000, 'PREMIUM_ECONOMY', 50)).toBe(1500);
    expect(estimateSeatFare(1000, 'BUSINESS', 250)).toBe(2850);
    expect(estimateSeatFare(1000, 'FIRST', 500)).toBe(5000);

    expect(formatCurrency(1850, 'USD')).toBe('$1,850');
    expect(formatDuration(125)).toBe('2h 05m');
    expect(formatTimeUtc('2026-11-22T09:05:00Z')).toBe('09:05');
    expect(formatDateShort('2026-11-22T09:05:00Z')).toContain('Nov');
    expect(formatCabinLabel('FIRST')).toBe('First · The Residence');
    expect(formatCabinLabel('BUSINESS')).toBe('Business Suite');
    expect(formatCabinLabel('PREMIUM_ECONOMY')).toBe('Premium Economy');
    expect(formatCabinLabel('ECONOMY')).toBe('Economy');
    expect(formatFeatureLabel('LIE_FLAT_SUITE')).toBe('Lie Flat Suite');
  });

  it('ticks useCountdown down to zero and expires accurately', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-22T12:00:00Z'));

    const nullHook = renderHook(() => useCountdown(null));
    expect(nullHook.result.current).toEqual({ remainingSeconds: 0, formatted: '00:00', isExpired: false });

    const futureIso = '2026-11-22T12:02:05Z';
    const activeHook = renderHook(() => useCountdown(futureIso));
    expect(activeHook.result.current.remainingSeconds).toBe(125);
    expect(activeHook.result.current.formatted).toBe('02:05');
    expect(activeHook.result.current.isExpired).toBe(false);

    act(() => {
      vi.advanceTimersByTime(125_000);
    });
    expect(activeHook.result.current.remainingSeconds).toBe(0);
    expect(activeHook.result.current.isExpired).toBe(true);
  });

  it('updates document title cleanly on mount and restores previous title on unmount', () => {
    document.title = 'Initial Tab';
    const first = renderHook(({ title }) => useDocumentTitle(title), {
      initialProps: { title: 'Flight Search' },
    });
    expect(document.title).toBe('Flight Search — Skybook');

    first.rerender({ title: '404 · Skybook' });
    expect(document.title).toBe('404 · Skybook');

    first.unmount();
    expect(document.title).toBe('Initial Tab');
  });

  it('navigates roving tabindex across Arrow, Home, and End keys with wrap-around', () => {
    render(<RovingHarness />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveAttribute('tabindex', '-1');

    fireEvent.keyDown(tabs[0], { key: 'ArrowLeft' });
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(tabs[2], { key: 'ArrowRight' });
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(tabs[0], { key: 'End' });
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(tabs[2], { key: 'Home' });
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('detects WebGL support safely and converts currencies in useFormatPrice', () => {
    const glHook = renderHook(() => useWebGLSupport());
    expect(typeof glHook.result.current).toBe('boolean');

    const priceHook = renderHook(() => useFormatPrice());
    expect(priceHook.result.current.formatPrice(1000)).toContain('1,000');

    act(() => {
      priceHook.result.current.setCurrency('BRL');
    });
    expect(priceHook.result.current.currency).toBe('BRL');
    expect(priceHook.result.current.formatExact(5150, 'BRL')).toContain('5,150');
  });
});

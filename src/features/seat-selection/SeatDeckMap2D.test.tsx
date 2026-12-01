import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { useLocaleStore } from '@/core/i18n/localeStore';
import type { Seat } from '@/core/types/api';
import { tokens } from '@/shared/theme/tokens';
import { SeatDeckMap2D } from './SeatDeckMap2D';

const MOCK_SEATS: Seat[] = [
  {
    inventoryId: '1',
    seatNumber: '12A',
    cabinClass: 'PREMIUM_ECONOMY',
    rowNumber: 12,
    columnLetter: 'A',
    positionX: -2.35,
    positionY: 0,
    positionZ: 4.9,
    extraFee: 420,
    features: ['WINDOW'],
    restrictions: [],
    status: 'AVAILABLE',
    heldByCurrentUser: false,
    holdExpiresAt: null,
  },
  {
    inventoryId: '2',
    seatNumber: '12B',
    cabinClass: 'PREMIUM_ECONOMY',
    rowNumber: 12,
    columnLetter: 'B',
    positionX: -1.55,
    positionY: 0,
    positionZ: 4.9,
    extraFee: 420,
    features: [],
    restrictions: [],
    status: 'BOOKED',
    heldByCurrentUser: false,
    holdExpiresAt: null,
  },
  {
    inventoryId: '3',
    seatNumber: '12K',
    cabinClass: 'PREMIUM_ECONOMY',
    rowNumber: 12,
    columnLetter: 'K',
    positionX: 2.35,
    positionY: 0,
    positionZ: 4.9,
    extraFee: 420,
    features: ['WINDOW'],
    restrictions: [],
    status: 'AVAILABLE',
    heldByCurrentUser: false,
    holdExpiresAt: null,
  },
];

describe('SeatDeckMap2D', () => {
  afterEach(() => {
    useLocaleStore.getState().setLocale('en');
  });

  it('selects available seat, disables booked seat, and supports arrow-key navigation', () => {
    const onToggle = vi.fn();
    const onFocus = vi.fn();

    render(
      <ThemeProvider theme={tokens}>
        <SeatDeckMap2D
          seats={MOCK_SEATS}
          selectedSeatNumbers={[]}
          onToggleSeat={onToggle}
          onFocusSeat={onFocus}
        />
      </ThemeProvider>
    );

    const seat12A = screen.getByRole('button', { name: /Seat 12A AVAILABLE/i });
    const seat12B = screen.getByRole('button', { name: /Seat 12B BOOKED/i });
    const seat12K = screen.getByRole('button', { name: /Seat 12K AVAILABLE/i });

    expect(seat12B).toBeDisabled();
    fireEvent.click(seat12A);
    expect(onToggle).toHaveBeenCalledWith(MOCK_SEATS[0]);

    seat12A.focus();
    fireEvent.keyDown(seat12A, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(seat12K);
    expect(onFocus).toHaveBeenCalledWith(MOCK_SEATS[2]);
  });

  it('renders PT livres counter and dispatches 3D inspect CTA when an inspected seat is active', () => {
    useLocaleStore.getState().setLocale('pt');
    const onInspectIn3D = vi.fn();

    render(
      <ThemeProvider theme={tokens}>
        <SeatDeckMap2D
          seats={MOCK_SEATS}
          selectedSeatNumbers={['12A']}
          inspectedSeat={MOCK_SEATS[0]}
          onToggleSeat={vi.fn()}
          onFocusSeat={vi.fn()}
          onInspectIn3D={onInspectIn3D}
        />
      </ThemeProvider>
    );

    expect(screen.getByText(/2 livres/i)).toBeInTheDocument();
    expect(screen.getAllByText('Econômica Premium').length).toBeGreaterThanOrEqual(2);

    fireEvent.click(screen.getByRole('button', { name: /Inspecionar assento 12A em 3D/i }));
    expect(onInspectIn3D).toHaveBeenCalledWith(MOCK_SEATS[0]);
  });
});

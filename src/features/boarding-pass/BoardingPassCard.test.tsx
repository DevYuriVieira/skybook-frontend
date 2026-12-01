import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { useLocaleStore } from '@/core/i18n/localeStore';
import type { BoardingPass } from '@/core/types/api';
import { tokens } from '@/shared/theme/tokens';
import { BoardingPassCard } from './BoardingPassCard';

const PASS: BoardingPass = {
  id: 'bp-1',
  reservationId: 'res-1',
  passCode: 'BP-DXB99K-12A',
  bookingCode: 'DXB99K',
  passengerName: 'Yuri Silva',
  flightNumber: 'SB 215',
  originCode: 'DXB',
  destinationCode: 'LAX',
  departureUtc: '2026-11-23T08:00:00Z',
  seatNumber: '12A',
  cabinClass: 'PREMIUM_ECONOMY',
  gate: 'A12',
  boardingGroup: 'GROUP 3 - PREMIUM',
  qrPayload: 'SKYBOOK-DEMO-QR|DXB99K|SB215|DXB-LAX|12A|BP-DXB99K-12A',
  issuedAt: '2026-11-21T01:00:00Z',
};

describe('BoardingPassCard', () => {
  it('renders route, seat, passenger, and PDF export action in EN and PT', () => {
    useLocaleStore.getState().setLocale('en');
    const { rerender } = render(
      <ThemeProvider theme={tokens}>
        <BoardingPassCard pass={PASS} />
      </ThemeProvider>
    );

    expect(screen.getByText('DXB')).toBeInTheDocument();
    expect(screen.getByText('LAX')).toBeInTheDocument();
    expect(screen.getByText('12A')).toBeInTheDocument();
    expect(screen.getByText('Yuri Silva')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Export PDF/i })).toBeInTheDocument();

    useLocaleStore.getState().setLocale('pt');
    rerender(
      <ThemeProvider theme={tokens}>
        <BoardingPassCard pass={PASS} />
      </ThemeProvider>
    );

    expect(screen.getByText('Assento')).toBeInTheDocument();
    expect(screen.getByText('Passageiro')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Exportar PDF/i })).toBeInTheDocument();
    useLocaleStore.getState().setLocale('en');
  });
});

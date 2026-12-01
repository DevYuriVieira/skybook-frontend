import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { useLocaleStore } from '@/core/i18n/localeStore';
import type { Flight, Seat } from '@/core/types/api';
import { TravelTimeline } from '@/features/profile/TravelTimeline';
import { SeatInspectorCard } from '@/features/seat-selection/SeatInspectorCard';
import { BookingStepper } from '@/shared/components/BookingStepper';
import { tokens } from '@/shared/theme/tokens';
import { JourneyPreviewCard } from './JourneyPreviewCard';

const FLIGHT: Flight = {
  id: 'f-1',
  flightNumber: 'SB 880',
  airlineCode: 'SB',
  airlineName: 'Skybook Royal Airways',
  aircraftModel: 'B777-300ER Sovereign',
  hasResidenceSuite: false,
  originCode: 'DOH',
  originCity: 'Doha',
  destinationCode: 'AKL',
  destinationCity: 'Auckland',
  departureUtc: '2026-12-10T10:00:00Z',
  arrivalUtc: '2026-12-11T01:00:00Z',
  durationMinutes: 900,
  stops: 0,
  basePrice: 1500,
  cabinPrice: 3900,
  cabinClass: 'BUSINESS',
  currency: 'USD',
  status: 'SCHEDULED',
  gate: 'B04',
  availableSeats: 14,
};

const SEAT_4A: Seat = {
  inventoryId: 'inv-4a',
  seatNumber: '4A',
  cabinClass: 'BUSINESS',
  rowNumber: 4,
  columnLetter: 'A',
  positionX: -2.1,
  positionY: 0,
  positionZ: -7.5,
  extraFee: 250,
  features: ['WINDOW', 'LIE_FLAT'],
  restrictions: ['BASSINET_ZONE'],
  status: 'AVAILABLE',
  heldByCurrentUser: false,
  holdExpiresAt: null,
};

function renderThemed(ui: React.ReactNode) {
  return render(<ThemeProvider theme={tokens}>{ui}</ThemeProvider>);
}

describe('JourneyPreviewCard, BookingStepper, TravelTimeline & SeatInspectorCard UI tests', () => {
  afterEach(() => {
    useLocaleStore.getState().setLocale('en');
  });

  it('marks active step and completed steps cleanly in BookingStepper', () => {
    renderThemed(<BookingStepper currentStep={3} />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(4);
    expect(items[2]).toHaveAttribute('aria-current', 'step');
    expect(items[0]).toHaveTextContent(/completed/i);
    expect(items[1]).toHaveTextContent(/completed/i);
  });

  it('renders JourneyPreviewCard both with full flight/PNR details and empty held-seat fallback', () => {
    renderThemed(
      <JourneyPreviewCard
        flight={FLIGHT}
        bookingCode="SB9K2A"
        mealPreference="HALAL_ARABIAN"
        groundPrivilege="CHAUFFEUR_TRANSFER"
        totalAmount={19827.5}
        currency="BRL"
        passengers={[
          {
            id: 'p1',
            seatNumber: '4A',
            cabinClass: 'BUSINESS',
            fullName: 'Claire Laurent',
            documentNumber: '******7766',
            birthDate: '1991-04-12',
            nationality: 'France',
            email: 'claire@skybook.io',
          },
        ]}
      />
    );

    expect(screen.getByText('PNR SB9K2A')).toBeInTheDocument();
    expect(screen.getByText('Doha → Auckland')).toBeInTheDocument();
    expect(screen.getByText('Claire Laurent')).toBeInTheDocument();
    expect(screen.getByText('******7766')).toBeInTheDocument();
    expect(screen.getByText('Authoritative Total')).toBeInTheDocument();

    renderThemed(<JourneyPreviewCard selectedSeatNumbers={['1A', '1K']} />);
    expect(screen.getByText('Itinerary Summary')).toBeInTheDocument();
    expect(screen.getByText('Seat 1A')).toBeInTheDocument();
    expect(screen.getByText('Seat 1K')).toBeInTheDocument();
  });

  it('renders localized TravelTimeline nodes across CONFIRMED, AWAITING_PAYMENT, and CANCELLED states', () => {
    const { rerender } = renderThemed(<TravelTimeline status="AWAITING_PAYMENT" />);
    expect(screen.getByText('02 · Payment').closest('li')).toHaveAttribute('aria-current', 'step');

    rerender(
      <ThemeProvider theme={tokens}>
        <TravelTimeline status="CONFIRMED" />
      </ThemeProvider>
    );
    expect(screen.getByText('03 · Boarding').closest('li')).toHaveAttribute('aria-current', 'step');

    useLocaleStore.getState().setLocale('pt');
    rerender(
      <ThemeProvider theme={tokens}>
        <TravelTimeline status="CANCELLED" />
      </ThemeProvider>
    );
    expect(screen.getByLabelText('Linha do tempo da viagem')).toBeInTheDocument();
    expect(screen.getByText('CANCELLED')).toBeInTheDocument();
  });

  it('renders SeatInspectorCard banners, seat attributes, hold timer, release, and continue CTA', () => {
    const onContinue = vi.fn();
    const onReleaseHolds = vi.fn();
    const onInspectIn3D = vi.fn();
    const futureHold = new Date(Date.now() + 300_000).toISOString();

    renderThemed(
      <SeatInspectorCard
        flight={FLIGHT}
        focusedSeat={SEAT_4A}
        selectedSeats={[SEAT_4A]}
        maxSeats={6}
        holdExpiresAt={futureHold}
        heldSeatsCount={1}
        isHolding={false}
        isReleasing={false}
        isLiveBackend={false}
        errorMessage="Demo seat warning"
        isAuthenticated
        onReleaseHolds={onReleaseHolds}
        onInspectIn3D={onInspectIn3D}
        onContinue={onContinue}
      />
    );

    expect(screen.getByText(/Demo mode · interactive seat map/i)).toBeInTheDocument();
    expect(screen.getByText('Demo seat warning')).toBeInTheDocument();
    expect(screen.getByText('Seat 4A')).toBeInTheDocument();
    expect(screen.getByText('Window')).toBeInTheDocument();
    expect(screen.getByText(/Restriction: Bassinet Zone/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Inspect Seat 4A in 3D/i }));
    expect(onInspectIn3D).toHaveBeenCalledWith(SEAT_4A);

    fireEvent.click(screen.getByRole('button', { name: /Release Hold/i }));
    expect(onReleaseHolds).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Lock Seats & Enter Passengers/i }));
    expect(onContinue).toHaveBeenCalledTimes(1);
  });
});

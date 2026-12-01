import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { useLocaleStore } from '@/core/i18n/localeStore';
import type { Flight } from '@/core/types/api';
import { tokens } from '@/shared/theme/tokens';
import { FlightCard } from './FlightCard';
import { FlightFiltersBar, type FlightFilterState } from './FlightFiltersBar';

const SAMPLE_FLIGHT: Flight = {
  id: 'flight-3301',
  flightNumber: 'SB 215',
  airlineCode: 'SB',
  airlineName: 'Skybook Royal Airways',
  aircraftModel: 'A380-800 Prestige',
  hasResidenceSuite: true,
  originCode: 'DXB',
  originCity: 'Dubai',
  destinationCode: 'LAX',
  destinationCity: 'Los Angeles',
  departureUtc: '2026-12-01T08:30:00Z',
  arrivalUtc: '2026-12-01T23:45:00Z',
  durationMinutes: 915,
  stops: 0,
  basePrice: 1200,
  cabinPrice: 3120,
  cabinClass: 'BUSINESS',
  currency: 'USD',
  status: 'SCHEDULED',
  gate: 'A12',
  availableSeats: 18,
};

function renderThemed(ui: React.ReactNode) {
  return render(<ThemeProvider theme={tokens}>{ui}</ThemeProvider>);
}

describe('FlightCard & FlightFiltersBar black-box UI suite', () => {
  afterEach(() => {
    useLocaleStore.getState().setLocale('en');
  });

  it('renders FlightCard route info, toggles expandable cabin specs drawer, and triggers callbacks', () => {
    const onSelect = vi.fn();
    const onToggleCompare = vi.fn();

    renderThemed(
      <FlightCard
        flight={SAMPLE_FLIGHT}
        onSelect={onSelect}
        isCompared={false}
        onToggleCompare={onToggleCompare}
      />
    );

    expect(screen.getByText('SB 215')).toBeInTheDocument();
    expect(screen.getByText('First Suite')).toBeInTheDocument();
    expect(screen.getByText('Skybook Royal Airways')).toBeInTheDocument();
    expect(screen.getByText('DXB')).toBeInTheDocument();
    expect(screen.getByText('LAX')).toBeInTheDocument();

    const detailsToggle = screen.getByRole('button', { name: /Cabin & Fare Details/i });
    expect(detailsToggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(detailsToggle);
    expect(detailsToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/78 in flat bed/i)).toBeInTheDocument();

    const compareBtn = screen.getByRole('button', { name: /Compare/i });
    expect(compareBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(compareBtn);
    expect(onToggleCompare).toHaveBeenCalledWith(SAMPLE_FLIGHT);

    fireEvent.click(screen.getByRole('button', { name: /Explore 3D Cabin/i }));
    expect(onSelect).toHaveBeenCalledWith(SAMPLE_FLIGHT);
  });

  it('omits First Suite badge on non-residence aircraft and shows added state when compared', () => {
    renderThemed(
      <FlightCard
        flight={{ ...SAMPLE_FLIGHT, hasResidenceSuite: false, stops: 1 }}
        onSelect={vi.fn()}
        isCompared
        onToggleCompare={vi.fn()}
        selectLabel="Select Journey"
      />
    );

    expect(screen.queryByText('First Suite')).not.toBeInTheDocument();
    expect(screen.getByText(/1 stop/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Added/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /Select Journey/i })).toBeInTheDocument();
  });

  it('dispatches filter changes for sort, airline, maxPrice, nonStopOnly, and reset on FlightFiltersBar', () => {
    const initial: FlightFilterState = {
      sortBy: 'departure_asc',
      airlineCode: '',
      maxPrice: '',
      nonStopOnly: false,
    };
    const onChange = vi.fn();
    const onReset = vi.fn();

    renderThemed(
      <FlightFiltersBar
        totalResults={12}
        filters={initial}
        onChange={onChange}
        onReset={onReset}
      />
    );

    expect(screen.getByText(/12/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Earliest Departure/i), { target: { value: 'price_asc' } });
    expect(onChange).toHaveBeenLastCalledWith({ ...initial, sortBy: 'price_asc' });

    fireEvent.change(screen.getByLabelText(/All Airlines/i), { target: { value: 'SB' } });
    expect(onChange).toHaveBeenLastCalledWith({ ...initial, airlineCode: 'SB' });

    fireEvent.change(screen.getByLabelText(/Max price \(\$\)/i), { target: { value: '2800' } });
    expect(onChange).toHaveBeenLastCalledWith({ ...initial, maxPrice: '2800' });

    fireEvent.click(screen.getByRole('checkbox', { name: /Non-stop only/i }));
    expect(onChange).toHaveBeenLastCalledWith({ ...initial, nonStopOnly: true });

    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});

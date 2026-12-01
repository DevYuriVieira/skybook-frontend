import type { FormEvent } from 'react';
import { ArrowLeftRight, Search } from 'lucide-react';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { TripType } from '@/core/store/bookingStore';
import type { Airport, CabinClass } from '@/core/types/api';
import {
  FieldGroup,
  Label,
  MonoData,
  PrimaryButton,
  SelectInput,
  SurfaceCard,
  TextInput,
} from '@/shared/components/Primitives';
import {
  SearchGrid,
  TripToggleBtn,
  TripToggleGroup,
  TripTypeBar,
} from './FlightSearch.styles';

export interface SearchFormState {
  tripType: TripType;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
  cabinClass: CabinClass;
}

interface FlightSearchBarProps {
  airports: Airport[];
  value: SearchFormState;
  onChange: (next: SearchFormState) => void;
  onSubmit: () => void;
}

export function FlightSearchBar({ airports, value, onChange, onSubmit }: FlightSearchBarProps) {
  const { t } = useTranslation();
  const { destinations } = useLocalizedCatalog();
  const airportOptions =
    airports.length > 0
      ? airports.map((a) => ({ code: a.code, city: a.city }))
      : destinations.map((d) => ({ code: d.code, city: d.city }));

  const isRoundTrip = value.tripType === 'ROUND_TRIP';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handleSwapAirports = () => {
    onChange({
      ...value,
      origin: value.destination,
      destination: value.origin,
    });
  };

  return (
    <SurfaceCard $tone="paper" $padding="1.15rem 1.25rem">
      <TripTypeBar>
        <TripToggleGroup role="radiogroup" aria-label={t.flights.eyebrow}>
          <TripToggleBtn
            type="button"
            role="radio"
            aria-checked={!isRoundTrip}
            $active={!isRoundTrip}
            onClick={() => onChange({ ...value, tripType: 'ONE_WAY', returnDate: '' })}
          >
            {t.flights.oneWay}
          </TripToggleBtn>
          <TripToggleBtn
            type="button"
            role="radio"
            aria-checked={isRoundTrip}
            $active={isRoundTrip}
            onClick={() => onChange({ ...value, tripType: 'ROUND_TRIP' })}
          >
            {t.flights.roundTrip}
          </TripToggleBtn>
        </TripToggleGroup>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {(value.origin || value.destination) && (
            <button
              type="button"
              onClick={handleSwapAirports}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                border: 'none',
                background: 'transparent',
                color: 'var(--sb-copper-text)',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
            >
              <ArrowLeftRight size={13} aria-hidden="true" />
              {t.flights.swapRoute}
            </button>
          )}
          <MonoData style={{ fontSize: '0.72rem', color: 'var(--sb-slate)' }}>
            {isRoundTrip ? t.flights.twoLegLabel : t.flights.oneWayLabel}
          </MonoData>
        </div>
      </TripTypeBar>

      <SearchGrid
        $cols={isRoundTrip ? 6 : 5}
        onSubmit={handleSubmit}
        aria-label={t.hero.searchAria}
      >
        <FieldGroup>
          <Label htmlFor="search-origin">{t.flights.origin}</Label>
          <SelectInput
            id="search-origin"
            value={value.origin}
            onChange={(e) => onChange({ ...value, origin: e.target.value })}
          >
            <option value="">{t.flights.allDepartures}</option>
            {airportOptions.map((a) => (
              <option key={a.code} value={a.code}>
                {a.code} — {a.city}
              </option>
            ))}
          </SelectInput>
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="search-dest">{t.flights.destination}</Label>
          <SelectInput
            id="search-dest"
            value={value.destination}
            onChange={(e) => onChange({ ...value, destination: e.target.value })}
          >
            <option value="">{t.flights.allDestinations}</option>
            {airportOptions.map((a) => (
              <option key={a.code} value={a.code}>
                {a.code} — {a.city}
              </option>
            ))}
          </SelectInput>
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="search-departure">{t.flights.departure}</Label>
          <TextInput
            id="search-departure"
            type="date"
            value={value.departureDate}
            onChange={(e) => onChange({ ...value, departureDate: e.target.value })}
          />
        </FieldGroup>

        {isRoundTrip && (
          <FieldGroup>
            <Label htmlFor="search-return">{t.flights.returnLabel}</Label>
            <TextInput
              id="search-return"
              type="date"
              min={value.departureDate || undefined}
              value={value.returnDate}
              onChange={(e) => onChange({ ...value, returnDate: e.target.value })}
            />
          </FieldGroup>
        )}

        <FieldGroup>
          <Label htmlFor="search-cabin">{t.flights.cabinAndTravelers}</Label>
          <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 0.75fr', gap: '0.45rem' }}>
            <SelectInput
              id="search-cabin"
              aria-label={t.hero.cabinClass}
              value={value.cabinClass}
              onChange={(e) => onChange({ ...value, cabinClass: e.target.value as CabinClass })}
            >
              <option value="ECONOMY">{t.hero.economy}</option>
              <option value="PREMIUM_ECONOMY">{t.hero.premiumEconomy}</option>
              <option value="BUSINESS">{t.hero.business}</option>
              <option value="FIRST">{t.hero.first}</option>
            </SelectInput>
            <SelectInput
              aria-label={t.hero.travelers}
              value={value.passengers}
              onChange={(e) => onChange({ ...value, passengers: Number(e.target.value) })}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </SelectInput>
          </div>
        </FieldGroup>

        <PrimaryButton type="submit" style={{ height: '44px' }}>
          <Search size={15} aria-hidden="true" />
          {t.flights.updateSearch}
        </PrimaryButton>
      </SearchGrid>
    </SurfaceCard>
  );
}

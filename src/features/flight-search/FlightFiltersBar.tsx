import { useTranslation } from '@/core/i18n/useTranslation';
import type { FlightSearchParams } from '@/core/types/api';
import { GhostButton, SelectInput, TextInput } from '@/shared/components/Primitives';
import { FilterControls, FiltersRow } from './FlightSearch.styles';

export interface FlightFilterState {
  sortBy: NonNullable<FlightSearchParams['sortBy']>;
  airlineCode: string;
  maxPrice: string;
  nonStopOnly: boolean;
}

interface FlightFiltersBarProps {
  totalResults: number;
  filters: FlightFilterState;
  onChange: (next: FlightFilterState) => void;
  onReset: () => void;
}

export function FlightFiltersBar({ totalResults, filters, onChange, onReset }: FlightFiltersBarProps) {
  const { t, fmt } = useTranslation();

  return (
    <FiltersRow>
      <div aria-live="polite" style={{ fontSize: '0.9rem', color: 'var(--sb-ink-muted)' }}>
        <strong style={{ color: 'var(--sb-ink)' }}>{fmt(t.flights.resultsCount, { count: totalResults })}</strong>
      </div>

      <FilterControls>
        <SelectInput
          aria-label={t.flights.sortEarliest}
          style={{ width: 'auto', padding: '0.52rem 0.85rem' }}
          value={filters.sortBy}
          onChange={(e) =>
            onChange({ ...filters, sortBy: e.target.value as FlightFilterState['sortBy'] })
          }
        >
          <option value="departure_asc">{t.flights.sortEarliest}</option>
          <option value="price_asc">{t.flights.sortPriceAsc}</option>
          <option value="price_desc">{t.flights.sortPriceDesc}</option>
          <option value="duration_asc">{t.flights.sortDuration}</option>
        </SelectInput>

        <SelectInput
          aria-label={t.flights.allAirlines}
          style={{ width: 'auto', padding: '0.52rem 0.85rem' }}
          value={filters.airlineCode}
          onChange={(e) => onChange({ ...filters, airlineCode: e.target.value })}
        >
          <option value="">{t.flights.allAirlines}</option>
          <option value="SB">Skybook Royal (SB)</option>
          <option value="AZ">Aurelia Intercontinental (AZ)</option>
          <option value="LV">Lumiere Aviation (LV)</option>
        </SelectInput>

        <TextInput
          aria-label={t.flights.maxPricePlaceholder}
          type="number"
          min={100}
          step={100}
          placeholder={t.flights.maxPricePlaceholder}
          style={{ width: '138px', padding: '0.52rem 0.85rem' }}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
        />

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.84rem',
            fontWeight: 600,
            color: 'var(--sb-ink)',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={filters.nonStopOnly}
            onChange={(e) => onChange({ ...filters, nonStopOnly: e.target.checked })}
          />
          {t.flights.nonStopOnly}
        </label>

        <GhostButton type="button" onClick={onReset} style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}>
          {t.common.reset}
        </GhostButton>
      </FilterControls>
    </FiltersRow>
  );
}

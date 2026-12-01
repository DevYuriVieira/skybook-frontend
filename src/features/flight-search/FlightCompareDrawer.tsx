import { ArrowRight, X } from 'lucide-react';
import styled from 'styled-components';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { Flight } from '@/core/types/api';
import { GhostButton, MonoData, PrimaryButton, StatusBadge } from '@/shared/components/Primitives';
import { useFormatPrice } from '@/shared/hooks/useFormatPrice';
import { formatCabinLabel, formatDuration, formatTimeUtc } from '@/shared/utils/formatters';

const DrawerWrap = styled.section`
  margin-bottom: 2rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  padding: 1.5rem;
  box-shadow: ${({ theme }) => theme.shadows.darkCard};
`;

const CompareTable = styled.div`
  overflow-x: auto;
  margin-top: 1.15rem;

  table {
    width: 100%;
    border-collapse: collapse;
    min-width: 580px;
  }

  th,
  td {
    text-align: left;
    padding: 0.75rem 0.9rem;
    border-bottom: 1px solid ${({ theme }) => theme.colors.navyBorder};
    font-size: 0.86rem;
  }

  th {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: ${({ theme }) => theme.colors.champagne};
    width: 150px;
  }
`;

interface FlightCompareDrawerProps {
  flights: Flight[];
  onRemove: (flightId: string) => void;
  onClear: () => void;
  onSelect: (flight: Flight) => void;
}

export function FlightCompareDrawer({
  flights,
  onRemove,
  onClear,
  onSelect,
}: FlightCompareDrawerProps) {
  const { locale, t, fmt } = useTranslation();
  const { formatPrice } = useFormatPrice();
  if (flights.length === 0) {
    return null;
  }

  return (
    <DrawerWrap aria-label={t.flights.comparisonTitle} aria-live="polite">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <StatusBadge $tone="copper">{fmt(t.flights.comparingBadge, { count: flights.length })}</StatusBadge>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.55rem', fontWeight: 500, marginTop: '0.35rem' }}>
            {t.flights.comparisonTitle}
          </h2>
        </div>
        <GhostButton type="button" $onDark onClick={onClear} style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem' }}>
          {t.flights.clearComparison}
        </GhostButton>
      </div>

      <CompareTable>
        <table>
          <thead>
            <tr>
              <th scope="col">{t.flights.compareCriteria}</th>
              {flights.map((f) => (
                <td key={f.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <strong style={{ color: '#ffffff' }}>
                      <MonoData>{f.flightNumber}</MonoData> · {f.airlineName}
                    </strong>
                    <button
                      type="button"
                      onClick={() => onRemove(f.id)}
                      aria-label={`Remove ${f.flightNumber} from comparison`}
                      style={{ background: 'transparent', border: 'none', color: '#B8C5D4', padding: 4 }}
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>
                </td>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t.flights.compareRoute}</th>
              {flights.map((f) => (
                <td key={f.id}>
                  <MonoData>{f.originCode} → {f.destinationCode}</MonoData>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t.flights.compareSchedule}</th>
              {flights.map((f) => (
                <td key={f.id}>
                  <MonoData>
                    {formatTimeUtc(f.departureUtc)} – {formatTimeUtc(f.arrivalUtc)}
                  </MonoData>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t.flights.compareDuration}</th>
              {flights.map((f) => (
                <td key={f.id}>
                  <MonoData>{formatDuration(f.durationMinutes)}</MonoData> ·{' '}
                  {f.stops === 0 ? t.common.nonStop : `${f.stops} ${t.common.stops}`}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t.flights.compareAircraft}</th>
              {flights.map((f) => (
                <td key={f.id}>
                  {f.aircraftModel}
                  {f.hasResidenceSuite ? ` · ${t.flights.firstSuiteBadge}` : ''}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">
                {fmt(t.flights.compareFare, { cabin: formatCabinLabel(flights[0].cabinClass, locale) })}
              </th>
              {flights.map((f) => (
                <td key={f.id}>
                  <strong style={{ fontFamily: "'Fraunces', serif", fontSize: '1.35rem', color: '#D7BC8D' }}>
                    {formatPrice(f.cabinPrice)}
                  </strong>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t.flights.compareAction}</th>
              {flights.map((f) => (
                <td key={f.id}>
                  <PrimaryButton
                    type="button"
                    $onDark
                    onClick={() => onSelect(f)}
                    style={{ padding: '0.5rem 0.9rem', fontSize: '0.78rem' }}
                  >
                    {t.flights.selectCabin} <ArrowRight size={13} aria-hidden="true" />
                  </PrimaryButton>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </CompareTable>
    </DrawerWrap>
  );
}

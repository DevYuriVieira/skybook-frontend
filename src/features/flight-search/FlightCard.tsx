import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ChevronUp, Scale, Sparkles } from 'lucide-react';
import { getDestinationByCode } from '@/core/catalog/destinations';
import { EDITORIAL_MEDIA, type MediaAsset } from '@/core/catalog/media';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { Flight } from '@/core/types/api';
import { EditorialImage } from '@/shared/components/EditorialImage';
import { GhostButton, MonoData, PrimaryButton, StatusBadge } from '@/shared/components/Primitives';
import { useFormatPrice } from '@/shared/hooks/useFormatPrice';
import {
  formatCabinLabel,
  formatDateShort,
  formatDuration,
  formatTimeUtc,
} from '@/shared/utils/formatters';
import {
  AirportBlock,
  ArcLine,
  CityText,
  FlightArc,
  FlightCardGrid,
  FlightCardWrapper,
  FlightDetailsDrawer,
  IataText,
  PriceAmount,
  PriceColumn,
  RouteTimeline,
  TimeText,
} from './FlightSearch.styles';

interface FlightCardProps {
  flight: Flight;
  onSelect: (flight: Flight) => void;
  selectLabel?: string;
  isCompared?: boolean;
  onToggleCompare?: (flight: Flight) => void;
  thumbnailOverride?: MediaAsset;
}

export function FlightCard({
  flight,
  onSelect,
  selectLabel,
  isCompared = false,
  onToggleCompare,
  thumbnailOverride,
}: FlightCardProps) {
  const { locale, t, fmt } = useTranslation();
  const { cabinComparison } = useLocalizedCatalog();
  const { formatPrice } = useFormatPrice();
  const [expanded, setExpanded] = useState(false);
  const destinationGuide = getDestinationByCode(flight.destinationCode);
  const thumb = thumbnailOverride ?? destinationGuide?.heroImage ?? EDITORIAL_MEDIA.aerialWindowView;
  const cabinSpec =
    cabinComparison.find((c) => c.cabinClass === flight.cabinClass) ?? cabinComparison[1];
  const detailsId = `flight-details-${flight.id}`;

  return (
    <FlightCardWrapper aria-label={`Flight ${flight.flightNumber} from ${flight.originCity} to ${flight.destinationCity}`}>
      <FlightCardGrid>
        <EditorialImage
          src={thumb.src}
          alt={thumb.alt}
          ratio="4/3"
          radius="8px"
          sizes="(max-width: 1020px) 100vw, 180px"
        />

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
            <StatusBadge $tone="navy">
              <MonoData>{flight.flightNumber}</MonoData>
            </StatusBadge>
            {flight.hasResidenceSuite && (
              <StatusBadge $tone="copper">
                <Sparkles size={11} aria-hidden="true" />
                {t.flights.firstSuiteBadge}
              </StatusBadge>
            )}
          </div>
          <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--sb-ink)', marginBottom: '0.18rem' }}>
            {flight.airlineName}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--sb-ink-muted)' }}>
            {flight.aircraftModel} · {fmt(t.flights.seatsRemaining, { count: flight.availableSeats })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--sb-slate)', fontWeight: 500 }}>
              {formatDateShort(flight.departureUtc, locale)}
            </span>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={() => setExpanded((prev) => !prev)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                border: 'none',
                background: 'transparent',
                color: 'var(--sb-copper-text)',
                fontSize: '0.76rem',
                fontWeight: 700,
                padding: 0,
              }}
            >
              {expanded ? t.flights.hideDetails : t.flights.showDetails}
              {expanded ? (
                <ChevronUp size={13} aria-hidden="true" />
              ) : (
                <ChevronDown size={13} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <RouteTimeline>
          <AirportBlock>
            <TimeText>{formatTimeUtc(flight.departureUtc)}</TimeText>
            <IataText>{flight.originCode}</IataText>
            <CityText>{flight.originCity}</CityText>
          </AirportBlock>

          <FlightArc>
            <MonoData>{formatDuration(flight.durationMinutes)}</MonoData>
            <ArcLine aria-hidden="true" />
            <span>{flight.stops === 0 ? t.common.nonStop : `${flight.stops} ${t.common.stops}`}</span>
          </FlightArc>

          <AirportBlock $align="right">
            <TimeText>{formatTimeUtc(flight.arrivalUtc)}</TimeText>
            <IataText>{flight.destinationCode}</IataText>
            <CityText>{flight.destinationCity}</CityText>
          </AirportBlock>
        </RouteTimeline>

        <PriceColumn>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--sb-slate)' }}>
            {formatCabinLabel(flight.cabinClass, locale)}
          </div>
          <PriceAmount>{formatPrice(flight.cabinPrice)}</PriceAmount>

          <div style={{ display: 'flex', gap: '0.45rem', width: '100%', marginTop: '0.35rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            {onToggleCompare && (
              <GhostButton
                type="button"
                aria-pressed={isCompared}
                onClick={() => onToggleCompare(flight)}
                style={{
                  padding: '0.52rem 0.72rem',
                  fontSize: '0.76rem',
                  borderColor: isCompared ? 'var(--sb-copper)' : undefined,
                  color: isCompared ? 'var(--sb-copper-text)' : undefined,
                }}
              >
                {isCompared ? <Check size={13} aria-hidden="true" /> : <Scale size={13} aria-hidden="true" />}
                {isCompared ? t.flights.added : t.flights.compare}
              </GhostButton>
            )}

            <PrimaryButton
              type="button"
              onClick={() => onSelect(flight)}
              style={{ padding: '0.56rem 0.95rem', fontSize: '0.8rem' }}
            >
              {selectLabel ?? t.flights.explore3dCabin}
              <ArrowRight size={14} aria-hidden="true" />
            </PrimaryButton>
          </div>
        </PriceColumn>
      </FlightCardGrid>

      {expanded && (
        <FlightDetailsDrawer id={detailsId}>
          <div>
            <dt>{t.flights.seatArchitecture}</dt>
            <dd>
              {cabinSpec.pitch} · {cabinSpec.recline}
            </dd>
          </div>
          <div>
            <dt>{t.flights.baggageAllowance}</dt>
            <dd>{cabinSpec.baggage}</dd>
          </div>
          <div>
            <dt>{t.flights.diningAndGround}</dt>
            <dd>{cabinSpec.loungeAccess}</dd>
          </div>
          <div>
            <dt>{t.flights.flexibility}</dt>
            <dd>{t.flights.flexibilityText}</dd>
          </div>
        </FlightDetailsDrawer>
      )}
    </FlightCardWrapper>
  );
}

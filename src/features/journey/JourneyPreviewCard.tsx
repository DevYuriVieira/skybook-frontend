import { getDestinationByCode } from '@/core/catalog/destinations';
import { EDITORIAL_MEDIA } from '@/core/catalog/media';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useBookingStore } from '@/core/store/bookingStore';
import type { Flight, ReservationPassenger } from '@/core/types/api';
import { EditorialImage } from '@/shared/components/EditorialImage';
import { Eyebrow, MonoData, StatusBadge, SurfaceCard } from '@/shared/components/Primitives';
import { useFormatPrice } from '@/shared/hooks/useFormatPrice';
import {
  formatCabinLabel,
  formatDateShort,
  formatDuration,
  formatTimeUtc,
} from '@/shared/utils/formatters';
import { RouteMapSvg } from './RouteMapSvg';

interface JourneyPreviewCardProps {
  flight?: Flight;
  selectedSeatNumbers?: string[];
  passengers?: ReservationPassenger[];
  totalAmount?: number;
  currency?: string;
  mealPreference?: string;
  groundPrivilege?: string;
  bookingCode?: string;
}

export function JourneyPreviewCard({
  flight,
  selectedSeatNumbers,
  passengers,
  totalAmount,
  currency,
  mealPreference: persistedMeal,
  groundPrivilege: persistedGround,
  bookingCode,
}: JourneyPreviewCardProps) {
  const { locale, t } = useTranslation();
  const { formatPrice, formatExact } = useFormatPrice();
  const storePrefs = useBookingStore();
  const activeMeal = persistedMeal ?? storePrefs.mealPreference;
  const activeGround = persistedGround ?? storePrefs.groundPrivilege;
  const destGuide = getDestinationByCode(flight?.destinationCode);
  const photo = destGuide?.heroImage ?? EDITORIAL_MEDIA.aerialWindowView;

  const mealLabels: Record<string, string> = {
    SEASONAL_TASTING: t.preferences.mealSeasonal,
    PLANT_BASED: t.preferences.mealPlant,
    HALAL_ARABIAN: t.preferences.mealHalal,
    JAPANESE_KAISEKI: t.preferences.mealKaiseki,
    MEDITERRANEAN: t.preferences.mealMediterranean,
  };
  const groundLabels: Record<string, string> = {
    LOUNGE_ACCESS: t.preferences.groundLounge,
    CHAUFFEUR_TRANSFER: t.preferences.groundChauffeur,
    FAST_TRACK: t.preferences.groundFastTrack,
  };

  return (
    <SurfaceCard style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <EditorialImage src={photo.src} alt={photo.alt} ratio="16/9" radius="8px" />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        <Eyebrow>Journey Preview</Eyebrow>
        {bookingCode && (
          <StatusBadge $tone="navy">
            <MonoData>PNR {bookingCode}</MonoData>
          </StatusBadge>
        )}
      </div>

      {flight ? (
        <>
          <div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.65rem', fontWeight: 500, color: 'var(--sb-ink)' }}>
              {flight.originCity} → {flight.destinationCity}
            </h2>
            <div style={{ fontSize: '0.84rem', color: 'var(--sb-ink-muted)', marginTop: '0.2rem' }}>
              {flight.airlineName} · <MonoData>{flight.flightNumber}</MonoData> · {flight.aircraftModel}
            </div>
          </div>

          <RouteMapSvg
            originCode={flight.originCode}
            destinationCode={flight.destinationCode}
            originCity={flight.originCity}
            destinationCity={flight.destinationCity}
          />

          <dl
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '0.75rem',
              padding: '0.85rem 0',
              borderTop: '1px solid var(--sb-border)',
              borderBottom: '1px solid var(--sb-border)',
            }}
          >
            <div>
              <dt style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--sb-slate)' }}>
                {locale === 'pt' ? 'Partida' : 'Departure'}
              </dt>
              <dd style={{ fontSize: '0.86rem', fontWeight: 600, marginTop: 2 }}>
                <MonoData>{formatTimeUtc(flight.departureUtc)} UTC</MonoData>
              </dd>
              <dd style={{ fontSize: '0.74rem', color: 'var(--sb-ink-muted)' }}>{formatDateShort(flight.departureUtc)}</dd>
            </div>
            <div>
              <dt style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--sb-slate)' }}>
                {locale === 'pt' ? 'Duração' : 'Duration'}
              </dt>
              <dd style={{ fontSize: '0.86rem', fontWeight: 600, marginTop: 2 }}>
                <MonoData>{formatDuration(flight.durationMinutes)}</MonoData>
              </dd>
              <dd style={{ fontSize: '0.74rem', color: 'var(--sb-ink-muted)' }}>
                {flight.stops === 0 ? t.common.nonStop : `${flight.stops} ${t.common.stops}`}
              </dd>
            </div>
            <div>
              <dt style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--sb-slate)' }}>
                {locale === 'pt' ? 'Chegada' : 'Arrival'}
              </dt>
              <dd style={{ fontSize: '0.86rem', fontWeight: 600, marginTop: 2 }}>
                <MonoData>{formatTimeUtc(flight.arrivalUtc)} UTC</MonoData>
              </dd>
              <dd style={{ fontSize: '0.74rem', color: 'var(--sb-ink-muted)' }}>{flight.destinationCode}</dd>
            </div>
          </dl>
        </>
      ) : (
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.5rem', fontWeight: 500 }}>
          Itinerary Summary
        </h2>
      )}

      {passengers && passengers.length > 0 && (
        <div>
          <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--sb-slate)', marginBottom: '0.5rem' }}>
            Passengers &amp; Assigned Seats
          </div>
          {passengers.map((p) => (
            <div
              key={p.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.5rem 0',
                borderBottom: '1px solid var(--sb-border-soft)',
                fontSize: '0.86rem',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, color: 'var(--sb-ink)' }}>{p.fullName}</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--sb-ink-muted)' }}>{p.documentNumber}</div>
              </div>
              <StatusBadge $tone="copper">
                <MonoData>{p.seatNumber}</MonoData> · {formatCabinLabel(p.cabinClass)}
              </StatusBadge>
            </div>
          ))}
        </div>
      )}

      {!passengers && selectedSeatNumbers && selectedSeatNumbers.length > 0 && (
        <div>
          <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--sb-slate)', marginBottom: '0.45rem' }}>
            Held Seats
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {selectedSeatNumbers.map((s) => (
              <StatusBadge key={s} $tone="copper">
                <MonoData>Seat {s}</MonoData>
              </StatusBadge>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        <StatusBadge $tone="neutral">{mealLabels[activeMeal] ?? activeMeal}</StatusBadge>
        <StatusBadge $tone="neutral">{groundLabels[activeGround] ?? activeGround}</StatusBadge>
      </div>

      {totalAmount !== undefined && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: '0.5rem' }}>
          <span style={{ color: 'var(--sb-ink-muted)', fontSize: '0.88rem' }}>
            {locale === 'pt' ? 'Total Oficial' : 'Authoritative Total'}
          </span>
          <strong style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', fontWeight: 500, color: 'var(--sb-ink)' }}>
            {currency ? formatExact(totalAmount, currency) : formatPrice(totalAmount)}
          </strong>
        </div>
      )}
    </SurfaceCard>
  );
}

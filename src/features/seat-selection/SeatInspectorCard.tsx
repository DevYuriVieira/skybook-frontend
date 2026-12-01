import { ArrowRight, Box, Clock, Eye, ShieldCheck, Sparkles, Unlock } from 'lucide-react';
import { getDestinationByCode } from '@/core/catalog/destinations';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { Flight, Seat } from '@/core/types/api';
import { EditorialImage } from '@/shared/components/EditorialImage';
import {
  CopperButton,
  ErrorBanner,
  GhostButton,
  InfoBanner,
  MonoData,
  PrimaryButton,
  StatusBadge,
  SurfaceCard,
} from '@/shared/components/Primitives';
import { useCountdown } from '@/shared/hooks/useCountdown';
import { estimateSeatFare } from '@/shared/utils/fareEstimate';
import { useFormatPrice } from '@/shared/hooks/useFormatPrice';
import {
  formatCabinLabel,
  formatFeatureLabel,
} from '@/shared/utils/formatters';

interface SeatInspectorCardProps {
  flight: Flight;
  focusedSeat: Seat | null;
  selectedSeats: Seat[];
  maxSeats: number;
  holdExpiresAt: string | null;
  heldSeatsCount?: number;
  isHolding: boolean;
  isReleasing?: boolean;
  isLiveBackend: boolean;
  errorMessage: string | null;
  isAuthenticated: boolean;
  onReleaseHolds?: () => void;
  onInspectIn3D?: (seat: Seat) => void;
  onViewWindowFromSeat?: (seat: Seat) => void;
  onContinue: () => void;
}

export function SeatInspectorCard({
  flight,
  focusedSeat,
  selectedSeats,
  maxSeats,
  holdExpiresAt,
  heldSeatsCount = 0,
  isHolding,
  isReleasing = false,
  isLiveBackend,
  errorMessage,
  isAuthenticated,
  onReleaseHolds,
  onInspectIn3D,
  onViewWindowFromSeat,
  onContinue,
}: SeatInspectorCardProps) {
  const { locale, t, fmt } = useTranslation();
  const { formatPrice } = useFormatPrice();
  const countdown = useCountdown(holdExpiresAt);
  const destination = getDestinationByCode(flight.destinationCode);

  const estimatedTotal = selectedSeats.reduce(
    (sum, seat) => sum + estimateSeatFare(flight.basePrice, seat.cabinClass, seat.extraFee),
    0
  );

  return (
    <SurfaceCard style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      {destination && (
        <EditorialImage
          src={destination.heroImage.src}
          alt={destination.heroImage.alt}
          ratio="16/9"
          radius="8px"
        />
      )}

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
          <StatusBadge $tone="navy">
            <MonoData>{flight.flightNumber}</MonoData>
          </StatusBadge>
          <MonoData style={{ fontSize: '0.82rem', color: 'var(--sb-slate)', fontWeight: 600 }}>
            {flight.originCode} → {flight.destinationCode}
          </MonoData>
        </div>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.65rem', fontWeight: 500, color: 'var(--sb-ink)' }}>
          {t.seats.inspectorTitle}
        </h2>
        <p style={{ fontSize: '0.84rem', color: 'var(--sb-ink-muted)', marginTop: '0.2rem' }}>
          {fmt(t.seats.inspectorSub, { max: maxSeats })}
        </p>
      </div>

      {!isLiveBackend && <InfoBanner>{t.seats.demoBanner}</InfoBanner>}

      {holdExpiresAt && !countdown.isExpired && (
        <InfoBanner style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <Clock size={16} aria-hidden="true" />
            {t.seats.holdActive} <MonoData><strong>{countdown.formatted}</strong></MonoData> {t.seats.remaining}
          </span>
          {onReleaseHolds && heldSeatsCount > 0 && (
            <GhostButton
              type="button"
              disabled={isReleasing}
              onClick={onReleaseHolds}
              style={{ padding: '0.32rem 0.65rem', fontSize: '0.74rem' }}
            >
              <Unlock size={12} aria-hidden="true" />
              {isReleasing ? t.seats.releasing : t.seats.releaseHold}
            </GhostButton>
          )}
        </InfoBanner>
      )}

      {errorMessage && <ErrorBanner>{errorMessage}</ErrorBanner>}

      {focusedSeat && (
        <div
          aria-live="polite"
          style={{
            padding: '0.95rem 1rem',
            borderRadius: '8px',
            background: 'var(--sb-sand)',
            border: '1px solid var(--sb-border)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.1rem', color: 'var(--sb-ink)' }}>
              {fmt(t.passengersPage.seatBadge, { seat: focusedSeat.seatNumber })}
            </strong>
            <StatusBadge $tone="neutral">{formatCabinLabel(focusedSeat.cabinClass, locale)}</StatusBadge>
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--sb-ink-muted)', marginTop: '0.4rem' }}>
            {t.seats.selectionFee}{' '}
            <strong style={{ color: 'var(--sb-ink)' }}>
              +{formatPrice(focusedSeat.extraFee)}
            </strong>
          </div>
          {focusedSeat.features.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.65rem' }}>
              {focusedSeat.features.map((feat) => (
                <StatusBadge key={feat} $tone="copper">
                  <Sparkles size={10} aria-hidden="true" />
                  {formatFeatureLabel(feat, locale)}
                </StatusBadge>
              ))}
            </div>
          )}
          {focusedSeat.restrictions.length > 0 && (
            <div style={{ fontSize: '0.78rem', color: 'var(--sb-warning)', fontWeight: 600, marginTop: '0.5rem' }}>
              {t.seats.restriction}{' '}
              {focusedSeat.restrictions.map((item) => formatFeatureLabel(item, locale)).join(', ')}
            </div>
          )}
          {onInspectIn3D && (
            <CopperButton
              type="button"
              onClick={() => onInspectIn3D(focusedSeat)}
              style={{ width: '100%', marginTop: '0.75rem', padding: '0.55rem 0.9rem', fontSize: '0.78rem' }}
            >
              <Box size={14} aria-hidden="true" />
              {fmt(t.aircraft.inspectIn3dCta, { seat: focusedSeat.seatNumber })}
              <ArrowRight size={14} aria-hidden="true" />
            </CopperButton>
          )}
          {onViewWindowFromSeat &&
            (focusedSeat.features.includes('WINDOW') ||
              focusedSeat.columnLetter === 'A' ||
              focusedSeat.columnLetter === 'K') && (
              <GhostButton
                type="button"
                onClick={() => onViewWindowFromSeat(focusedSeat)}
                style={{ width: '100%', marginTop: '0.45rem', padding: '0.5rem 0.9rem', fontSize: '0.78rem' }}
              >
                <Eye size={14} aria-hidden="true" />
                {t.aircraft.previewWindowCta}
              </GhostButton>
            )}
        </div>
      )}

      <div style={{ borderTop: '1px solid var(--sb-border)', paddingTop: '0.95rem' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--sb-slate)' }}>
          {fmt(t.seats.selectedLabel, { count: selectedSeats.length, max: maxSeats })}
        </div>
        {selectedSeats.length === 0 ? (
          <p style={{ fontSize: '0.85rem', color: 'var(--sb-ink-muted)', marginTop: '0.4rem' }}>
            {t.seats.emptySelection}
          </p>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.55rem' }}>
            {selectedSeats.map((s) => (
              <StatusBadge key={s.seatNumber} $tone="copper">
                <MonoData>{s.seatNumber}</MonoData> · {formatCabinLabel(s.cabinClass, locale)}
              </StatusBadge>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ color: 'var(--sb-ink-muted)', fontSize: '0.88rem' }}>{t.seats.estimatedTotal}</span>
        <strong style={{ fontFamily: "'Fraunces', serif", fontSize: '1.95rem', fontWeight: 500, color: 'var(--sb-ink)' }}>
          {formatPrice(estimatedTotal)}
        </strong>
      </div>

      <PrimaryButton
        type="button"
        disabled={selectedSeats.length === 0 || isHolding}
        onClick={onContinue}
        style={{ width: '100%' }}
      >
        {isHolding
          ? t.seats.lockingSeats
          : isAuthenticated
            ? t.seats.lockAndContinue
            : t.seats.signInToLock}
        <ArrowRight size={15} aria-hidden="true" />
      </PrimaryButton>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.76rem', color: 'var(--sb-ink-muted)' }}>
        <ShieldCheck size={14} color="var(--sb-success)" aria-hidden="true" />
        {t.seats.protectedNote}
      </div>
    </SurfaceCard>
  );
}

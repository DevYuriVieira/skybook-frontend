import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Clock, CreditCard, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { flightsApi } from '@/core/api/flightsApi';
import { ApiClientError } from '@/core/api/httpClient';
import { paymentsApi } from '@/core/api/paymentsApi';
import { reservationsApi } from '@/core/api/reservationsApi';
import { PREVIEW_FLIGHTS_CATALOG } from '@/core/catalog/fleet';
import {
  completeDemoPayment,
  getDemoReservation,
  isDemoId,
} from '@/core/demo/demoBookingService';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useBookingStore } from '@/core/store/bookingStore';
import { useFormatPrice } from '@/shared/hooks/useFormatPrice';
import { JourneyPreviewCard } from '@/features/journey/JourneyPreviewCard';
import { BookingStepper } from '@/shared/components/BookingStepper';
import {
  Container,
  ErrorBanner,
  InfoBanner,
  MonoData,
  PrimaryButton,
  Spinner,
  StatusBadge,
  SurfaceCard,
} from '@/shared/components/Primitives';
import { useCountdown } from '@/shared/hooks/useCountdown';

const CheckoutGrid = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 1.75rem;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const MethodOption = styled.button<{ $active: boolean }>`
  width: 100%;
  text-align: left;
  padding: 1rem 1.15rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1.5px solid
    ${({ $active, theme }) => ($active ? theme.colors.copper : theme.colors.borderHairline)};
  background: ${({ $active, theme }) => ($active ? theme.colors.mist : theme.colors.paper)};
  color: ${({ theme }) => theme.colors.inkPrimary};
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  transition: all 0.18s ease;
`;

export function CheckoutPage() {
  const { reservationId = '' } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { formatExact } = useFormatPrice();
  const queryClient = useQueryClient();
  const resetBooking = useBookingStore((s) => s.resetBooking);

  const [simulateFailure, setSimulateFailure] = useState(false);
  const [attemptCounter, setAttemptCounter] = useState(1);
  const [paymentMessage, setPaymentMessage] = useState<string | null>(null);

  const idempotencyKey = useMemo(
    () => `skybook-pay-${reservationId}-attempt-${attemptCounter}`,
    [reservationId, attemptCounter]
  );

  const isDemo = isDemoId(reservationId);

  const reservationQuery = useQuery({
    queryKey: ['reservation', reservationId],
    queryFn: async () => {
      if (isDemo) {
        const local = getDemoReservation(reservationId);
        if (!local) {
          throw new ApiClientError(404, 'DEMO_NOT_FOUND', 'Demo reservation expired or not found.');
        }
        return local;
      }
      return reservationsApi.getById(reservationId);
    },
    enabled: Boolean(reservationId),
    retry: isDemo ? 0 : 1,
  });

  const fallbackFlight =
    PREVIEW_FLIGHTS_CATALOG.find((f) => f.id === reservationQuery.data?.flightId) ??
    PREVIEW_FLIGHTS_CATALOG[0];

  const flightQuery = useQuery({
    queryKey: ['flight', reservationQuery.data?.flightId, reservationQuery.data?.cabinClass],
    queryFn: async () => {
      if (isDemo) {
        return fallbackFlight;
      }
      try {
        return await flightsApi.getFlight(
          reservationQuery.data!.flightId,
          reservationQuery.data!.cabinClass
        );
      } catch {
        return fallbackFlight;
      }
    },
    enabled: Boolean(reservationQuery.data?.flightId),
  });

  const countdown = useCountdown(reservationQuery.data?.expiresAt ?? null);

  const paymentMutation = useMutation({
    mutationFn: async () => {
      if (isDemo) {
        return completeDemoPayment(reservationId, simulateFailure, idempotencyKey);
      }
      return paymentsApi.process(
        {
          reservationId,
          paymentMethodToken: simulateFailure ? 'tok_decline' : 'tok_skybook_sandbox_visa',
          simulateFailure,
        },
        idempotencyKey
      );
    },
    onSuccess: (payment) => {
      queryClient.invalidateQueries({ queryKey: ['reservation', reservationId] });
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      if (payment.status === 'SUCCEEDED') {
        resetBooking();
        navigate(`/boarding-passes/${reservationId}`, { replace: true });
      } else {
        setPaymentMessage(payment.failureReason ?? 'Sandbox gateway declined payment. Try again with approval.');
        setAttemptCounter((c) => c + 1);
      }
    },
    onError: (err) => {
      setPaymentMessage(err instanceof ApiClientError ? err.message : 'Payment processing failed.');
    },
  });

  if (reservationQuery.isLoading) {
    return (
      <Container style={{ padding: '4rem 1.5rem' }}>
        <SurfaceCard style={{ display: 'flex', justifyContent: 'center', padding: '3.5rem' }}>
          <Spinner />
        </SurfaceCard>
      </Container>
    );
  }

  const reservation = reservationQuery.data;
  if (!reservation) {
    return (
      <Container style={{ padding: '3rem 1.5rem' }}>
        <ErrorBanner>Reservation not found or access denied.</ErrorBanner>
      </Container>
    );
  }

  return (
    <Container style={{ padding: '2.25rem 1.5rem 4rem' }}>
      <BookingStepper currentStep={4} />

      <CheckoutGrid>
        <SurfaceCard style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <StatusBadge $tone="navy">
                <MonoData>PNR · {reservation.bookingCode}</MonoData>
              </StatusBadge>
              <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', fontWeight: 500, marginTop: '0.45rem' }}>
                {t.checkoutPage.title}
              </h1>
            </div>
            <StatusBadge $tone="amber">Skybook Sandbox</StatusBadge>
          </div>

          <InfoBanner style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShieldAlert size={16} aria-hidden="true" />
            <span>
              {t.checkoutPage.sandboxNotice} Idempotency-Key:{' '}
              <MonoData><code>{idempotencyKey.slice(-16)}</code></MonoData>
            </span>
          </InfoBanner>

          {reservation.status === 'AWAITING_PAYMENT' && reservation.expiresAt && (
            <InfoBanner style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={16} aria-hidden="true" />
              {t.checkoutPage.holdExpires} <MonoData><strong>{countdown.formatted}</strong></MonoData>
            </InfoBanner>
          )}

          {paymentMessage && <ErrorBanner>{paymentMessage}</ErrorBanner>}

          <div role="radiogroup" aria-label="Sandbox payment authorization outcome" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <MethodOption
              type="button"
              role="radio"
              aria-checked={!simulateFailure}
              $active={!simulateFailure}
              onClick={() => setSimulateFailure(false)}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{t.checkoutPage.approveTitle}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--sb-ink-muted)' }}>
                  {t.checkoutPage.approveSub}
                </div>
              </div>
              <CreditCard size={18} color="var(--sb-ink)" aria-hidden="true" />
            </MethodOption>

            <MethodOption
              type="button"
              role="radio"
              aria-checked={simulateFailure}
              $active={simulateFailure}
              onClick={() => setSimulateFailure(true)}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{t.checkoutPage.declineTitle}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--sb-ink-muted)' }}>
                  {t.checkoutPage.declineSub}
                </div>
              </div>
              <ShieldAlert size={18} color="var(--sb-danger)" aria-hidden="true" />
            </MethodOption>
          </div>

          <PrimaryButton
            type="button"
            disabled={paymentMutation.isPending || reservation.status !== 'AWAITING_PAYMENT'}
            onClick={() => {
              setPaymentMessage(null);
              paymentMutation.mutate();
            }}
            style={{ width: '100%' }}
          >
            <ShieldCheck size={16} aria-hidden="true" />
            {paymentMutation.isPending
              ? t.checkoutPage.authorizing
              : `${t.checkoutPage.confirmPay} ${formatExact(reservation.totalAmount, reservation.currency)}`}
          </PrimaryButton>
        </SurfaceCard>

        <JourneyPreviewCard
          flight={flightQuery.data ?? fallbackFlight}
          passengers={reservation.passengers}
          totalAmount={reservation.totalAmount}
          currency={reservation.currency}
          mealPreference={reservation.mealPreference}
          groundPrivilege={reservation.groundPrivilege}
          bookingCode={reservation.bookingCode}
        />
      </CheckoutGrid>
    </Container>
  );
}

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { useFieldArray, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { flightsApi } from '@/core/api/flightsApi';
import { ApiClientError } from '@/core/api/httpClient';
import { reservationsApi } from '@/core/api/reservationsApi';
import { PREVIEW_FLIGHTS_CATALOG } from '@/core/catalog/fleet';
import { createDemoReservation } from '@/core/demo/demoBookingService';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useAuthStore } from '@/core/store/authStore';
import { useBookingStore } from '@/core/store/bookingStore';
import { useCurrencyStore } from '@/core/store/currencyStore';
import { JourneyPreviewCard } from '@/features/journey/JourneyPreviewCard';
import { BookingStepper } from '@/shared/components/BookingStepper';
import { OnboardPreferencesPanel } from './OnboardPreferencesPanel';
import {
  Container,
  ErrorBanner,
  FieldError,
  FieldGroup,
  GhostButton,
  InfoBanner,
  Label,
  MonoData,
  PrimaryButton,
  StatusBadge,
  SurfaceCard,
  TextInput,
} from '@/shared/components/Primitives';
import { useCountdown } from '@/shared/hooks/useCountdown';
import { passengersFormSchema, type PassengersFormValues } from './passengers.schema';

const LayoutGrid = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 0.85fr;
  gap: 1.75rem;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;

export function PassengersPage() {
  const { flightId = '' } = useParams();
  const navigate = useNavigate();
  const { t, fmt } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const currency = useCurrencyStore((s) => s.currency);
  const {
    cabinClass,
    selectedSeats,
    holdExpiresAt,
    mealPreference,
    groundPrivilege,
    setActiveReservationId,
  } = useBookingStore();
  const countdown = useCountdown(holdExpiresAt);

  const flightQuery = useQuery({
    queryKey: ['flight', flightId, cabinClass],
    queryFn: () => flightsApi.getFlight(flightId, cabinClass),
    enabled: Boolean(flightId),
    retry: 0,
  });

  const fallbackFlight =
    PREVIEW_FLIGHTS_CATALOG.find((f) => f.id === flightId) ?? PREVIEW_FLIGHTS_CATALOG[0];
  const activeFlight = flightQuery.data ?? fallbackFlight;

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PassengersFormValues>({
    resolver: zodResolver(passengersFormSchema),
    defaultValues: {
      passengers: selectedSeats.map((seatNumber, idx) => ({
        seatNumber,
        fullName: idx === 0 && user ? user.fullName : '',
        documentNumber: '',
        birthDate: '',
        nationality: '',
        email: idx === 0 && user ? user.email : '',
      })),
    },
  });

  const { fields } = useFieldArray({ control, name: 'passengers' });

  const createReservationMutation = useMutation({
    mutationFn: async (input: Parameters<typeof reservationsApi.create>[0]) => {
      try {
        return await reservationsApi.create(input);
      } catch (err) {
        if (err instanceof ApiClientError && (err.status === 0 || err.status >= 500)) {
          return createDemoReservation({
            flight: activeFlight,
            cabinClass,
            currency,
            mealPreference,
            groundPrivilege,
            passengers: input.passengers,
          });
        }
        throw err;
      }
    },
    onSuccess: (reservation) => {
      setActiveReservationId(reservation.id);
      navigate(`/checkout/${reservation.id}`);
    },
  });

  if (selectedSeats.length === 0) {
    return (
      <Container style={{ padding: '3rem 1.5rem' }}>
        <SurfaceCard style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--sb-ink-muted)', marginBottom: '1.25rem' }}>
            {t.passengersPage.emptySeats}
          </p>
          <PrimaryButton type="button" onClick={() => navigate(`/flights/${flightId}/seats`)}>
            {t.passengersPage.returnToSeats}
          </PrimaryButton>
        </SurfaceCard>
      </Container>
    );
  }

  const onSubmit = (values: PassengersFormValues) => {
    createReservationMutation.mutate({
      flightId,
      currency,
      mealPreference,
      groundPrivilege,
      passengers: values.passengers.map((p) => ({
        seatNumber: p.seatNumber,
        fullName: p.fullName,
        documentNumber: p.documentNumber,
        birthDate: p.birthDate,
        nationality: p.nationality,
        email: p.email || undefined,
      })),
    });
  };

  const apiError =
    createReservationMutation.error instanceof ApiClientError
      ? createReservationMutation.error.message
      : createReservationMutation.error
        ? 'Failed to create reservation.'
        : null;

  return (
    <Container style={{ padding: '2.25rem 1.5rem 4rem' }}>
      <BookingStepper currentStep={3} />

      <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(1.9rem, 3vw, 2.5rem)', fontWeight: 500, marginBottom: '1.25rem' }}>
        {t.passengersPage.title}
      </h1>

      {holdExpiresAt && (
        <InfoBanner style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={16} aria-hidden="true" />
          {countdown.isExpired
            ? 'Your temporary seat hold has expired. Submitting will re-verify seat availability.'
            : (
              <>
                Temporary seat hold active: <MonoData><strong>{countdown.formatted}</strong></MonoData> remaining
              </>
            )}
        </InfoBanner>
      )}

      {apiError && <ErrorBanner style={{ marginBottom: '1.25rem' }}>{apiError}</ErrorBanner>}

      <LayoutGrid>
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} noValidate>
          {fields.map((field, index) => {
            const itemErrors = errors.passengers?.[index];
            return (
              <SurfaceCard key={field.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
                  <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.45rem', fontWeight: 500 }}>
                    {fmt(t.passengersPage.passengerTitle, { n: index + 1 })}
                  </h2>
                  <StatusBadge $tone="copper">
                    <MonoData>{fmt(t.passengersPage.seatBadge, { seat: field.seatNumber })}</MonoData>
                  </StatusBadge>
                </div>

                <input type="hidden" {...register(`passengers.${index}.seatNumber`)} />

                <FormGrid>
                  <FieldGroup>
                    <Label htmlFor={`pax-name-${index}`}>{t.passengersPage.fullName}</Label>
                    <TextInput
                      id={`pax-name-${index}`}
                      placeholder="As printed on passport"
                      aria-invalid={Boolean(itemErrors?.fullName)}
                      {...register(`passengers.${index}.fullName`)}
                    />
                    {itemErrors?.fullName && <FieldError role="alert">{itemErrors.fullName.message}</FieldError>}
                  </FieldGroup>

                  <FieldGroup>
                    <Label htmlFor={`pax-doc-${index}`}>{t.passengersPage.documentNumber}</Label>
                    <TextInput
                      id={`pax-doc-${index}`}
                      placeholder="e.g. BR8839201"
                      aria-invalid={Boolean(itemErrors?.documentNumber)}
                      {...register(`passengers.${index}.documentNumber`)}
                    />
                    {itemErrors?.documentNumber && (
                      <FieldError role="alert">{itemErrors.documentNumber.message}</FieldError>
                    )}
                  </FieldGroup>

                  <FieldGroup>
                    <Label htmlFor={`pax-dob-${index}`}>{t.passengersPage.birthDate}</Label>
                    <TextInput
                      id={`pax-dob-${index}`}
                      type="date"
                      aria-invalid={Boolean(itemErrors?.birthDate)}
                      {...register(`passengers.${index}.birthDate`)}
                    />
                    {itemErrors?.birthDate && <FieldError role="alert">{itemErrors.birthDate.message}</FieldError>}
                  </FieldGroup>

                  <FieldGroup>
                    <Label htmlFor={`pax-nat-${index}`}>{t.passengersPage.nationality}</Label>
                    <TextInput
                      id={`pax-nat-${index}`}
                      placeholder="e.g. Brazilian"
                      aria-invalid={Boolean(itemErrors?.nationality)}
                      {...register(`passengers.${index}.nationality`)}
                    />
                    {itemErrors?.nationality && <FieldError role="alert">{itemErrors.nationality.message}</FieldError>}
                  </FieldGroup>

                  <FieldGroup style={{ gridColumn: '1 / -1' }}>
                    <Label htmlFor={`pax-email-${index}`}>{t.passengersPage.email}</Label>
                    <TextInput
                      id={`pax-email-${index}`}
                      type="email"
                      placeholder="passenger@domain.com"
                      aria-invalid={Boolean(itemErrors?.email)}
                      {...register(`passengers.${index}.email`)}
                    />
                    {itemErrors?.email && <FieldError role="alert">{itemErrors.email.message}</FieldError>}
                  </FieldGroup>
                </FormGrid>
              </SurfaceCard>
            );
          })}

          <OnboardPreferencesPanel />

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
            <GhostButton type="button" onClick={() => navigate(`/flights/${flightId}/seats`)}>
              <ArrowLeft size={15} aria-hidden="true" />
              {t.passengersPage.backToSeats}
            </GhostButton>

            <PrimaryButton type="submit" disabled={createReservationMutation.isPending}>
              {createReservationMutation.isPending ? t.passengersPage.creating : t.passengersPage.continueCheckout}
              <ArrowRight size={15} aria-hidden="true" />
            </PrimaryButton>
          </div>
        </form>

        <JourneyPreviewCard flight={activeFlight} selectedSeatNumbers={selectedSeats} />
      </LayoutGrid>
    </Container>
  );
}

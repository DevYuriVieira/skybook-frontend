import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, Compass, CreditCard, Ticket, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { authApi } from '@/core/api/authApi';
import { ApiClientError } from '@/core/api/httpClient';
import { reservationsApi } from '@/core/api/reservationsApi';
import { EDITORIAL_MEDIA } from '@/core/catalog/media';
import {
  cancelDemoReservation,
  isDemoId,
  listDemoReservations,
  updateDemoProfile,
} from '@/core/demo/demoBookingService';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useAuthStore } from '@/core/store/authStore';
import { toast } from '@/core/store/toastStore';
import type { Reservation, ReservationStatus } from '@/core/types/api';
import { ConfirmDialog } from '@/shared/components/ConfirmDialog';
import {
  Container,
  DangerButton,
  ErrorBanner,
  Eyebrow,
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
import { ReservationCardSkeleton } from '@/shared/components/Skeleton';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { useRovingTabIndex } from '@/shared/hooks/useRovingTabIndex';
import { formatCabinLabel, formatDateShort, formatFeatureLabel } from '@/shared/utils/formatters';
import { useFormatPrice } from '@/shared/hooks/useFormatPrice';
import { TravelTimeline } from './TravelTimeline';

const CompanionHero = styled.section`
  position: relative;
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  padding: clamp(2.75rem, 5vw, 4rem) 0;
  overflow: hidden;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.32;
  }

  & > div {
    position: relative;
    z-index: 2;
  }
`;

const CompanionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 1.75rem;
  align-items: start;
  padding: 2.5rem 0 4.5rem;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const TabRow = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
`;

const TabBtn = styled.button<{ $active: boolean }>`
  padding: 0.5rem 1rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryBg : theme.colors.borderStrong)};
  background: ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryBg : theme.colors.card)};
  color: ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryInk : theme.colors.inkPrimary)};
  font-size: 0.82rem;
  font-weight: 600;
`;

const PROFILE_TABS: Array<'upcoming' | 'history'> = ['upcoming', 'history'];

function statusTone(status: ReservationStatus): 'copper' | 'green' | 'amber' | 'red' | 'neutral' {
  switch (status) {
    case 'CONFIRMED':
      return 'green';
    case 'AWAITING_PAYMENT':
      return 'amber';
    case 'CANCELLED':
    case 'EXPIRED':
      return 'red';
    default:
      return 'neutral';
  }
}

export function ProfilePage() {
  const { locale, t, fmt } = useTranslation();
  const { formatExact } = useFormatPrice();
  useDocumentTitle(t.profile.eyebrow);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, updateUser } = useAuthStore();

  const [activeTab, setActiveTab] = useState<'upcoming' | 'history'>('upcoming');
  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [cancelTarget, setCancelTarget] = useState<Reservation | null>(null);

  const tabNav = useRovingTabIndex({
    items: PROFILE_TABS,
    activeIndex: PROFILE_TABS.indexOf(activeTab),
    onSelect: (_, tab) => setActiveTab(tab),
  });

  const reservationsQuery = useQuery({
    queryKey: ['reservations'],
    queryFn: async () => {
      try {
        const live = await reservationsApi.listMine();
        const demo = listDemoReservations();
        return demo.length > 0 ? [...demo, ...live] : live;
      } catch (err) {
        if (err instanceof ApiClientError && (err.status === 0 || err.status >= 500)) {
          return listDemoReservations();
        }
        if (isDemoId(user?.id)) {
          return listDemoReservations();
        }
        throw err;
      }
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: async () => {
      try {
        return await authApi.updateProfile({ fullName, phone: phone || undefined });
      } catch (err) {
        if (
          isDemoId(user?.id) ||
          (err instanceof ApiClientError && (err.status === 0 || err.status >= 500))
        ) {
          return updateDemoProfile({ fullName, phone: phone || undefined });
        }
        throw err;
      }
    },
    onSuccess: (updated) => {
      updateUser(updated);
      toast.success(
        locale === 'pt' ? 'Perfil atualizado' : 'Profile updated',
        locale === 'pt' ? 'Seus dados de viajante foram salvos.' : 'Your traveler details have been saved.'
      );
    },
    onError: (err) => {
      toast.danger(
        locale === 'pt' ? 'Falha ao salvar perfil' : 'Could not save profile',
        err instanceof ApiClientError ? err.message : 'Please try again.'
      );
    },
  });

  const cancelMutation = useMutation({
    mutationFn: async (id: string) =>
      isDemoId(id) ? cancelDemoReservation(id) : reservationsApi.cancel(id),
    onSuccess: (cancelled) => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      queryClient.invalidateQueries({ queryKey: ['boarding-passes'] });
      setCancelTarget(null);
      toast.info(
        locale === 'pt'
          ? `Reserva ${cancelled.bookingCode} cancelada`
          : `Reservation ${cancelled.bookingCode} cancelled`,
        locale === 'pt'
          ? 'Os assentos foram liberados novamente para o inventário.'
          : 'Assigned seats have been released back to flight inventory.'
      );
    },
    onError: (err) => {
      toast.danger(
        locale === 'pt' ? 'Falha no cancelamento' : 'Cancellation failed',
        err instanceof ApiClientError ? err.message : 'Unable to cancel reservation.'
      );
    },
  });

  const allReservations = reservationsQuery.data ?? [];
  const upcomingReservations = allReservations.filter(
    (r) => r.status === 'CONFIRMED' || r.status === 'AWAITING_PAYMENT' || r.status === 'PENDING_PASSENGERS'
  );
  const pastReservations = allReservations.filter(
    (r) => r.status === 'CANCELLED' || r.status === 'EXPIRED'
  );
  const visibleReservations = activeTab === 'upcoming' ? upcomingReservations : pastReservations;

  const pendingPaymentCount = upcomingReservations.filter((r) => r.status === 'AWAITING_PAYMENT').length;
  const confirmedCount = upcomingReservations.filter((r) => r.status === 'CONFIRMED').length;

  return (
    <>
      <CompanionHero>
        <img src={EDITORIAL_MEDIA.companionHorizon.src} alt="" aria-hidden="true" />
        <Container>
          <Eyebrow $onDark>{t.profile.eyebrow}</Eyebrow>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', fontWeight: 500, marginTop: '0.45rem' }}>
            {t.profile.welcome}{' '}
            <em style={{ fontStyle: 'italic', color: '#D7BC8D' }}>{user?.fullName.split(' ')[0] ?? t.common.traveler}</em>.
          </h1>
          <p style={{ marginTop: '0.6rem', color: '#D2DCE6', fontSize: '0.94rem', maxWidth: 560 }}>
            {t.profile.lead}
          </p>
          <div style={{ marginTop: '1.35rem', display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
            <PrimaryButton type="button" $onDark onClick={() => navigate('/flights')}>
              {t.profile.planNext}
            </PrimaryButton>
            <GhostButton type="button" $onDark onClick={() => navigate('/boarding-passes')}>
              <Ticket size={15} aria-hidden="true" />
              {t.profile.allPasses}
            </GhostButton>
            <GhostButton type="button" $onDark onClick={() => navigate('/destinations')}>
              <Compass size={15} aria-hidden="true" />
              {t.profile.guides}
            </GhostButton>
          </div>
        </Container>
      </CompanionHero>

      <Container>
        <CompanionGrid>
          <div>
            {(pendingPaymentCount > 0 || confirmedCount > 0) && (
              <InfoBanner style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Bell size={16} aria-hidden="true" />
                <span>
                  {pendingPaymentCount > 0
                    ? `Action required: ${pendingPaymentCount} reservation(s) awaiting payment before hold expiry.`
                    : `All clear: ${confirmedCount} confirmed journey(s) with digital boarding passes ready.`}
                </span>
              </InfoBanner>
            )}

            <TabRow role="tablist" aria-label={t.profile.eyebrow}>
              <TabBtn
                type="button"
                {...tabNav.getTabProps(0)}
                $active={activeTab === 'upcoming'}
                onClick={() => setActiveTab('upcoming')}
              >
                {fmt(t.profile.upcomingTab, { count: upcomingReservations.length })}
              </TabBtn>
              <TabBtn
                type="button"
                {...tabNav.getTabProps(1)}
                $active={activeTab === 'history'}
                onClick={() => setActiveTab('history')}
              >
                {fmt(t.profile.historyTab, { count: pastReservations.length })}
              </TabBtn>
            </TabRow>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {reservationsQuery.isLoading ? (
                <>
                  <ReservationCardSkeleton />
                  <ReservationCardSkeleton />
                </>
              ) : visibleReservations.length > 0 ? (
                visibleReservations.map((res) => (
                  <SurfaceCard key={res.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <StatusBadge $tone="navy">
                          <MonoData>PNR {res.bookingCode}</MonoData>
                        </StatusBadge>
                        <StatusBadge $tone={statusTone(res.status)}>
                          {res.status.replace('_', ' ')}
                        </StatusBadge>
                      </div>
                      <strong style={{ fontFamily: "'Fraunces', serif", fontSize: '1.65rem', fontWeight: 500, color: 'var(--sb-ink)' }}>
                        {formatExact(res.totalAmount, res.currency)}
                      </strong>
                    </div>

                    <div style={{ fontSize: '0.88rem', color: 'var(--sb-ink-muted)' }}>
                      {formatCabinLabel(res.cabinClass, locale)} · {formatDateShort(res.createdAt, locale)} ·{' '}
                      {res.passengers.length} {locale === 'pt' ? 'passageiro(s)' : 'passenger(s)'} (
                      <MonoData>{res.passengers.map((p) => p.seatNumber).join(', ')}</MonoData>)
                    </div>

                    {(res.mealPreference || res.groundPrivilege) && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {res.mealPreference && (
                          <StatusBadge $tone="neutral">{formatFeatureLabel(res.mealPreference, locale)}</StatusBadge>
                        )}
                        {res.groundPrivilege && (
                          <StatusBadge $tone="neutral">{formatFeatureLabel(res.groundPrivilege, locale)}</StatusBadge>
                        )}
                      </div>
                    )}

                    <TravelTimeline status={res.status} />

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', paddingTop: '0.35rem' }}>
                      {res.status === 'CONFIRMED' && (
                        <PrimaryButton
                          type="button"
                          onClick={() => navigate(`/boarding-passes/${res.id}`)}
                          style={{ padding: '0.52rem 1rem', fontSize: '0.8rem' }}
                        >
                          <Ticket size={14} aria-hidden="true" />
                          {t.profile.viewPass}
                        </PrimaryButton>
                      )}

                      {res.status === 'AWAITING_PAYMENT' && (
                        <PrimaryButton
                          type="button"
                          onClick={() => navigate(`/checkout/${res.id}`)}
                          style={{ padding: '0.52rem 1rem', fontSize: '0.8rem' }}
                        >
                          <CreditCard size={14} aria-hidden="true" />
                          {t.profile.completePayment}
                        </PrimaryButton>
                      )}

                      {(res.status === 'AWAITING_PAYMENT' || res.status === 'CONFIRMED') && (
                        <DangerButton
                          type="button"
                          disabled={cancelMutation.isPending}
                          onClick={() => setCancelTarget(res)}
                          style={{ padding: '0.52rem 1rem', fontSize: '0.8rem' }}
                        >
                          <XCircle size={14} aria-hidden="true" />
                          {t.profile.cancelReservation}
                        </DangerButton>
                      )}
                    </div>
                  </SurfaceCard>
                ))
              ) : (
                <SurfaceCard style={{ textAlign: 'center', padding: '3rem' }}>
                  <p style={{ color: 'var(--sb-ink-muted)', marginBottom: '1rem' }}>
                    {activeTab === 'upcoming'
                      ? 'You have no upcoming journeys yet. Discover a destination or compare routes to begin.'
                      : 'No past or cancelled reservations recorded.'}
                  </p>
                  <PrimaryButton type="button" onClick={() => navigate('/destinations')}>
                    Explore Destinations
                  </PrimaryButton>
                </SurfaceCard>
              )}
            </div>
          </div>

          <SurfaceCard style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
            <Eyebrow>Member Profile</Eyebrow>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.5rem', fontWeight: 500 }}>
              Account Details
            </h2>

            {updateProfileMutation.error && (
              <ErrorBanner>
                {updateProfileMutation.error instanceof ApiClientError
                  ? updateProfileMutation.error.message
                  : 'Could not save profile.'}
              </ErrorBanner>
            )}

            <FieldGroup>
              <Label htmlFor="profile-email">Email</Label>
              <TextInput id="profile-email" value={user?.email ?? ''} disabled />
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="profile-name">Full Name</Label>
              <TextInput id="profile-name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="profile-phone">Phone</Label>
              <TextInput
                id="profile-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 310 555 0194"
              />
            </FieldGroup>

            <PrimaryButton
              type="button"
              disabled={updateProfileMutation.isPending}
              onClick={() => updateProfileMutation.mutate()}
            >
              {updateProfileMutation.isPending ? 'Saving...' : 'Save Changes'}
            </PrimaryButton>
          </SurfaceCard>
        </CompanionGrid>
      </Container>

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        eyebrow={cancelTarget ? `PNR ${cancelTarget.bookingCode}` : 'Cancel Reservation'}
        title={t.profile.confirmCancelTitle}
        description={
          cancelTarget
            ? `PNR ${cancelTarget.bookingCode} · ${cancelTarget.passengers.length} (${formatExact(cancelTarget.totalAmount, cancelTarget.currency)}) · ${cancelTarget.passengers.map((p) => p.seatNumber).join(', ')}`
            : ''
        }
        policySummary={t.profile.cancelPolicy}
        confirmLabel={t.profile.confirmCancelBtn}
        cancelLabel={t.profile.keepReservation}
        destructive
        busy={cancelMutation.isPending}
        onCancel={() => setCancelTarget(null)}
        onConfirm={() => {
          if (cancelTarget) {
            cancelMutation.mutate(cancelTarget.id);
          }
        }}
      />
    </>
  );
}

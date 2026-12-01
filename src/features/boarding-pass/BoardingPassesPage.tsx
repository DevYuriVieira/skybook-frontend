import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { boardingPassesApi } from '@/core/api/boardingPassesApi';
import { ApiClientError } from '@/core/api/httpClient';
import { isDemoId, listDemoPasses } from '@/core/demo/demoBookingService';
import { useTranslation } from '@/core/i18n/useTranslation';
import {
  Container,
  ErrorBanner,
  Eyebrow,
  GhostButton,
  Spinner,
  SurfaceCard,
} from '@/shared/components/Primitives';
import { BoardingPassCard } from './BoardingPassCard';
import { BoardingPassVerifier } from './BoardingPassVerifier';

export function BoardingPassesPage() {
  const { reservationId } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [inspectPayload, setInspectPayload] = useState<string | null>(null);

  const passesQuery = useQuery({
    queryKey: ['boarding-passes', reservationId ?? 'mine'],
    queryFn: async () => {
      if (reservationId && isDemoId(reservationId)) {
        return listDemoPasses(reservationId);
      }
      try {
        return reservationId
          ? await boardingPassesApi.listByReservation(reservationId)
          : await boardingPassesApi.listMine();
      } catch (err) {
        if (err instanceof ApiClientError && (err.status === 0 || err.status >= 500)) {
          return listDemoPasses(reservationId);
        }
        throw err;
      }
    },
  });

  return (
    <Container style={{ padding: '2.75rem 1.5rem 4.5rem', maxWidth: '1020px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <Eyebrow>{t.boardingPassPage.eyebrow}</Eyebrow>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 500, marginTop: '0.35rem' }}>
            {t.boardingPassPage.title}
          </h1>
          <p style={{ color: 'var(--sb-ink-muted)', fontSize: '0.92rem', marginTop: '0.25rem' }}>
            {t.boardingPassPage.lead}
          </p>
        </div>

        <GhostButton type="button" onClick={() => navigate('/profile')}>
          <ArrowLeft size={15} aria-hidden="true" />
          {t.nav.myJourney}
        </GhostButton>
      </div>

      {passesQuery.error && (
        <ErrorBanner style={{ marginBottom: '1.5rem' }}>
          {passesQuery.error instanceof ApiClientError
            ? passesQuery.error.message
            : 'Unable to load boarding passes.'}
        </ErrorBanner>
      )}

      {passesQuery.isLoading ? (
        <SurfaceCard style={{ display: 'flex', justifyContent: 'center', padding: '3.5rem' }}>
          <Spinner />
        </SurfaceCard>
      ) : passesQuery.data && passesQuery.data.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {passesQuery.data.map((pass) => (
            <BoardingPassCard key={pass.id} pass={pass} onVerifySignature={setInspectPayload} />
          ))}
        </div>
      ) : (
        <SurfaceCard style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--sb-ink-muted)' }}>
            No issued boarding passes yet. Complete a flight reservation to receive your digital pass.
          </p>
        </SurfaceCard>
      )}

      <BoardingPassVerifier selectedPayload={inspectPayload} />
    </Container>
  );
}

import { useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import {
  boardingPassesApi,
  type BoardingPassVerificationResult,
} from '@/core/api/boardingPassesApi';
import { ApiClientError } from '@/core/api/httpClient';
import { useTranslation } from '@/core/i18n/useTranslation';
import {
  Eyebrow,
  MonoData,
  PrimaryButton,
  StatusBadge,
  SurfaceCard,
  TextInput,
} from '@/shared/components/Primitives';

interface BoardingPassVerifierProps {
  selectedPayload?: string | null;
}

export function BoardingPassVerifier({ selectedPayload }: BoardingPassVerifierProps) {
  const { t } = useTranslation();
  const [payload, setPayload] = useState(selectedPayload ?? '');
  const [offlineResult, setOfflineResult] = useState<string | null>(null);

  const verifyMutation = useMutation({
    mutationFn: (qrPayload: string) => boardingPassesApi.verifyQrPayload(qrPayload),
  });

  useEffect(() => {
    if (selectedPayload) {
      setPayload(selectedPayload);
      setOfflineResult(null);
      verifyMutation.mutate(selectedPayload);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPayload]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = payload.trim();
    if (!trimmed) return;
    setOfflineResult(null);
    verifyMutation.mutate(trimmed);
  };

  const result: BoardingPassVerificationResult | undefined = verifyMutation.data;
  const offlineFallback =
    verifyMutation.error instanceof ApiClientError &&
    (verifyMutation.error.status === 0 || verifyMutation.error.status >= 500) &&
    payload.trim().startsWith('SKYBOOK-V2|');

  return (
    <SurfaceCard style={{ marginTop: '2.25rem', display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
      <div>
        <Eyebrow>{t.boardingPassPage.verifierEyebrow}</Eyebrow>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.45rem', fontWeight: 500, marginTop: '0.25rem' }}>
          {t.boardingPassPage.verifierTitle}
        </h2>
        <p style={{ fontSize: '0.84rem', color: 'var(--sb-ink-muted)', marginTop: '0.2rem' }}>
          {t.boardingPassPage.verifierHint}
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
        <label htmlFor="qr-payload-input" className="sr-only">
          {t.boardingPassPage.verifierTitle}
        </label>
        <TextInput
          id="qr-payload-input"
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
          placeholder={t.boardingPassPage.verifierPlaceholder}
          style={{ flex: '1 1 320px', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem' }}
        />
        <PrimaryButton type="submit" disabled={!payload.trim() || verifyMutation.isPending}>
          <ShieldCheck size={15} aria-hidden="true" />
          {t.boardingPassPage.verifierBtn}
        </PrimaryButton>
      </form>

      {result && (
        <div aria-live="polite" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <StatusBadge $tone={result.valid ? 'green' : 'red'}>
            {result.valid ? <ShieldCheck size={13} aria-hidden="true" /> : <ShieldAlert size={13} aria-hidden="true" />}
            {result.valid ? t.boardingPassPage.verifiedBadge : t.boardingPassPage.invalidBadge}
          </StatusBadge>
          {result.valid && (
            <MonoData style={{ fontSize: '0.78rem', color: 'var(--sb-ink-muted)' }}>
              PNR {result.bookingCode} · {result.flightNumber} · {result.route} · Seat {result.seatNumber}
            </MonoData>
          )}
        </div>
      )}

      {(offlineFallback || offlineResult) && (
        <div aria-live="polite">
          <StatusBadge $tone="amber">{t.boardingPassPage.offlineFormatOk}</StatusBadge>
        </div>
      )}
    </SurfaceCard>
  );
}

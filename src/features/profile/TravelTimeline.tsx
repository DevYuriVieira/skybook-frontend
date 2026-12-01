import { CheckCircle2, Circle, Clock } from 'lucide-react';
import styled from 'styled-components';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { ReservationStatus } from '@/core/types/api';

const TimelineList = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.65rem;
  margin-top: 0.5rem;

  @media (max-width: 720px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 380px) {
    grid-template-columns: 1fr;
  }
`;

const TimelineNode = styled.li<{ $state: 'done' | 'current' | 'upcoming' }>`
  padding: 0.7rem 0.8rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid
    ${({ $state, theme }) =>
      $state === 'done'
        ? 'rgba(23, 107, 77, 0.32)'
        : $state === 'current'
          ? theme.colors.copper
          : theme.colors.borderHairline};
  background: ${({ $state, theme }) =>
    $state === 'done'
      ? theme.colors.successBg
      : $state === 'current'
        ? theme.colors.timelineCurrentBg
        : theme.colors.paper};
`;

interface TravelTimelineProps {
  status: ReservationStatus;
}

export function TravelTimeline({ status }: TravelTimelineProps) {
  const { locale } = useTranslation();
  const isPt = locale === 'pt';

  const stages: Array<{ label: string; detail: string; state: 'done' | 'current' | 'upcoming' }> =
    status === 'CONFIRMED'
      ? [
          { label: isPt ? '01 · Reservado' : '01 · Reserved', detail: isPt ? 'Assentos confirmados' : 'Seats confirmed', state: 'done' },
          { label: isPt ? '02 · Pagamento' : '02 · Payment', detail: isPt ? 'Autorizado e emitido' : 'Authorized & issued', state: 'done' },
          { label: isPt ? '03 · Embarque' : '03 · Boarding', detail: isPt ? 'Cartão pronto para o portão' : 'Pass ready for gate', state: 'current' },
          { label: isPt ? '04 · Chegada' : '04 · Arrival', detail: isPt ? 'Guia da cidade liberado' : 'City guide unlocked', state: 'upcoming' },
        ]
      : status === 'AWAITING_PAYMENT'
        ? [
            { label: isPt ? '01 · Reservado' : '01 · Reserved', detail: isPt ? 'Assentos em hold temporário' : 'Seats held temporarily', state: 'done' },
            { label: isPt ? '02 · Pagamento' : '02 · Payment', detail: isPt ? 'Aguardando confirmação' : 'Awaiting confirmation', state: 'current' },
            { label: isPt ? '03 · Embarque' : '03 · Boarding', detail: isPt ? 'Emitido após pagamento' : 'Issued after payment', state: 'upcoming' },
            { label: isPt ? '04 · Chegada' : '04 · Arrival', detail: isPt ? 'Briefing do destino' : 'Destination briefing', state: 'upcoming' },
          ]
        : [
            { label: isPt ? '01 · Criado' : '01 · Created', detail: isPt ? 'Itinerário registrado' : 'Itinerary logged', state: 'done' },
            { label: '02 · Status', detail: status.replace('_', ' '), state: 'current' },
            { label: isPt ? '03 · Embarque' : '03 · Boarding', detail: isPt ? 'Inativo' : 'Inactive', state: 'upcoming' },
            { label: isPt ? '04 · Chegada' : '04 · Arrival', detail: isPt ? 'Reserve novamente quando quiser' : 'Rebook anytime', state: 'upcoming' },
          ];

  return (
    <TimelineList aria-label={isPt ? 'Linha do tempo da viagem' : 'Journey timeline'}>
      {stages.map((stage) => (
        <TimelineNode
          key={stage.label}
          $state={stage.state}
          aria-current={stage.state === 'current' ? 'step' : undefined}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--sb-ink)' }}>
            {stage.state === 'done' ? (
              <CheckCircle2 size={13} color="var(--sb-success)" aria-hidden="true" />
            ) : stage.state === 'current' ? (
              <Clock size={13} color="var(--sb-copper-text)" aria-hidden="true" />
            ) : (
              <Circle size={13} color="var(--sb-ink-muted)" aria-hidden="true" />
            )}
            {stage.label}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--sb-ink-muted)', marginTop: '0.2rem' }}>
            {stage.detail}
          </div>
        </TimelineNode>
      ))}
    </TimelineList>
  );
}

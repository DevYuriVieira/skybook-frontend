import { CalendarPlus, Download, Plane, ShieldCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { BoardingPass } from '@/core/types/api';
import { GhostButton, PrimaryButton } from '@/shared/components/Primitives';
import { downloadFlightIcs } from '@/shared/utils/calendarExport';
import { formatCabinLabel, formatDateShort, formatTimeUtc } from '@/shared/utils/formatters';
import {
  PassCardShell,
  PassIata,
  PassMainPane,
  PassMetaGrid,
  PassMetaLabel,
  PassMetaValue,
  PassRouteHeader,
  PassSeatHighlight,
  PassStubPane,
} from './BoardingPass.styles';
import { exportBoardingPassPdf } from './exportBoardingPassPdf';

interface BoardingPassCardProps {
  pass: BoardingPass;
  onVerifySignature?: (qrPayload: string) => void;
}

export function BoardingPassCard({ pass, onVerifySignature }: BoardingPassCardProps) {
  const { locale, t } = useTranslation();

  return (
    <PassCardShell aria-label={`Boarding pass for ${pass.passengerName}, seat ${pass.seatNumber}`}>
      <PassMainPane>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--sb-slate)',
          }}
        >
          <span>{t.boardingPassPage.cardHeader}</span>
          <span style={{ color: 'var(--sb-copper-text)' }}>{formatCabinLabel(pass.cabinClass, locale)}</span>
        </div>

        <PassRouteHeader>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
            <PassIata>{pass.originCode}</PassIata>
            <Plane size={20} color="#B56E45" aria-hidden="true" />
            <PassIata>{pass.destinationCode}</PassIata>
          </div>
          <PassSeatHighlight>
            <span>{t.boardingPassPage.seatLabel}</span>
            <strong>{pass.seatNumber}</strong>
          </PassSeatHighlight>
        </PassRouteHeader>

        <PassMetaGrid>
          <div>
            <PassMetaLabel>{t.boardingPassPage.passengerLabel}</PassMetaLabel>
            <PassMetaValue>{pass.passengerName}</PassMetaValue>
          </div>
          <div>
            <PassMetaLabel>{t.boardingPassPage.flightLabel}</PassMetaLabel>
            <PassMetaValue>{pass.flightNumber}</PassMetaValue>
          </div>
          <div>
            <PassMetaLabel>{t.boardingPassPage.departureLabel}</PassMetaLabel>
            <PassMetaValue>
              {formatDateShort(pass.departureUtc, locale)} · {formatTimeUtc(pass.departureUtc)}
            </PassMetaValue>
          </div>
          <div>
            <PassMetaLabel>{t.boardingPassPage.gateLabel}</PassMetaLabel>
            <PassMetaValue>{pass.gate}</PassMetaValue>
          </div>
        </PassMetaGrid>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.76rem', color: 'var(--sb-ink-muted)' }}>
          <span>PNR: <strong>{pass.bookingCode}</strong></span>
          <span>{pass.boardingGroup}</span>
          <span>{t.boardingPassPage.codeLabel}: {pass.passCode}</span>
        </div>
      </PassMainPane>

      <PassStubPane>
        <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#D7BC8D' }}>
          {t.boardingPassPage.qrStubLabel}
        </div>
        <div style={{ padding: '0.65rem', background: '#FFFFFF', borderRadius: '8px' }}>
          <QRCodeSVG value={pass.qrPayload} size={124} level="M" title={`Boarding pass QR code ${pass.passCode}`} />
        </div>
        <PrimaryButton
          type="button"
          $onDark
          onClick={() => void exportBoardingPassPdf(pass)}
          style={{ width: '100%', padding: '0.55rem 0.9rem', fontSize: '0.78rem' }}
        >
          <Download size={14} aria-hidden="true" />
          {t.boardingPassPage.exportPdf}
        </PrimaryButton>
        <GhostButton
          type="button"
          $onDark
          onClick={() =>
            downloadFlightIcs({
              bookingCode: pass.bookingCode,
              flightNumber: pass.flightNumber,
              originCode: pass.originCode,
              destinationCode: pass.destinationCode,
              departureUtc: pass.departureUtc,
              seatNumber: pass.seatNumber,
              gate: pass.gate,
              cabinClass: pass.cabinClass,
              passengerName: pass.passengerName,
            })
          }
          style={{ width: '100%', padding: '0.46rem 0.85rem', fontSize: '0.75rem' }}
        >
          <CalendarPlus size={13} aria-hidden="true" />
          {t.boardingPassPage.addCalendar}
        </GhostButton>
        {onVerifySignature && (
          <GhostButton
            type="button"
            $onDark
            onClick={() => onVerifySignature(pass.qrPayload)}
            style={{ width: '100%', padding: '0.46rem 0.85rem', fontSize: '0.75rem' }}
          >
            <ShieldCheck size={13} aria-hidden="true" />
            {t.boardingPassPage.verifySignature}
          </GhostButton>
        )}
      </PassStubPane>
    </PassCardShell>
  );
}

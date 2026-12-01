import { type KeyboardEvent, useMemo, useRef } from 'react';
import { ArrowRight, Box, Eye } from 'lucide-react';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { CabinClass, Seat } from '@/core/types/api';
import { CopperButton, GhostButton, MonoData, StatusBadge } from '@/shared/components/Primitives';
import { formatCabinLabel } from '@/shared/utils/formatters';
import {
  CabinZoneBox,
  CabinZoneHeader,
  DeckWrapper,
  RowLabel,
  SeatCellButton,
  SeatRowLine,
} from './SeatSelection.styles';

const CABIN_ORDER: CabinClass[] = ['FIRST', 'BUSINESS', 'PREMIUM_ECONOMY', 'ECONOMY'];

interface SeatDeckMap2DProps {
  seats: Seat[];
  selectedSeatNumbers: string[];
  inspectedSeat?: Seat | null;
  onToggleSeat: (seat: Seat) => void;
  onFocusSeat: (seat: Seat) => void;
  onInspectIn3D?: (seat: Seat) => void;
  onViewWindowFromSeat?: (seat: Seat) => void;
}

export function SeatDeckMap2D({
  seats,
  selectedSeatNumbers,
  inspectedSeat,
  onToggleSeat,
  onFocusSeat,
  onInspectIn3D,
  onViewWindowFromSeat,
}: SeatDeckMap2DProps) {
  const { locale, t, fmt } = useTranslation();
  const seatRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const resolveVisualState = (seat: Seat) => {
    if (selectedSeatNumbers.includes(seat.seatNumber)) {
      return 'selected' as const;
    }
    if (seat.status === 'BOOKED') {
      return 'booked' as const;
    }
    if (seat.status === 'HELD') {
      return seat.heldByCurrentUser ? ('held_me' as const) : ('held_other' as const);
    }
    return 'available' as const;
  };

  const interactiveRows = useMemo(() => {
    const byRow = new Map<number, Seat[]>();
    seats.forEach((seat) => {
      const state = resolveVisualState(seat);
      if (state === 'booked' || state === 'held_other') {
        return;
      }
      const list = byRow.get(seat.rowNumber) ?? [];
      list.push(seat);
      byRow.set(seat.rowNumber, list);
    });
    return Array.from(byRow.entries())
      .sort(([a], [b]) => a - b)
      .map(([rowNumber, rowSeats]) => ({
        rowNumber,
        seats: [...rowSeats].sort((a, b) => a.positionX - b.positionX),
      }));
  }, [seats, selectedSeatNumbers]);

  const handleSeatKeyDown = (seat: Seat) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const rowIdx = interactiveRows.findIndex((r) => r.rowNumber === seat.rowNumber);
    if (rowIdx === -1) return;
    const currentRow = interactiveRows[rowIdx].seats;
    const colIdx = currentRow.findIndex((s) => s.inventoryId === seat.inventoryId);
    if (colIdx === -1) return;

    let target: Seat | undefined;
    if (event.key === 'ArrowRight') {
      target = currentRow[(colIdx + 1) % currentRow.length];
    } else if (event.key === 'ArrowLeft') {
      target = currentRow[(colIdx - 1 + currentRow.length) % currentRow.length];
    } else if (event.key === 'Home') {
      target = currentRow[0];
    } else if (event.key === 'End') {
      target = currentRow[currentRow.length - 1];
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const nextRowIdx =
        event.key === 'ArrowDown'
          ? Math.min(interactiveRows.length - 1, rowIdx + 1)
          : Math.max(0, rowIdx - 1);
      if (nextRowIdx !== rowIdx) {
        const candidates = interactiveRows[nextRowIdx].seats;
        target = candidates.reduce((closest, candidate) =>
          Math.abs(candidate.positionX - seat.positionX) < Math.abs(closest.positionX - seat.positionX)
            ? candidate
            : closest
        );
      }
    }

    if (target) {
      event.preventDefault();
      seatRefs.current[target.inventoryId]?.focus();
      onFocusSeat(target);
    }
  };

  const formatSeatStatusLabel = (status: Seat['status']) => {
    if (locale !== 'pt') {
      return status;
    }
    if (status === 'BOOKED') return t.seats.statusBooked;
    if (status === 'HELD') return t.seats.statusHeld;
    return t.seats.statusAvailable;
  };

  return (
    <DeckWrapper
      aria-label={
        locale === 'pt'
          ? 'Mapa 2D acessível da cabine. Use as setas do teclado para navegar pelos assentos.'
          : 'Accessible 2D cabin seat map. Use arrow keys to move across seats and rows.'
      }
    >
      {CABIN_ORDER.map((cabin) => {
        const cabinSeats = seats.filter((s) => s.cabinClass === cabin);
        if (cabinSeats.length === 0) {
          return null;
        }

        const rows = Array.from(new Set(cabinSeats.map((s) => s.rowNumber))).sort((a, b) => a - b);
        const cabinLabel = formatCabinLabel(cabin, locale);

        return (
          <CabinZoneBox key={cabin} aria-label={`${cabinLabel}`}>
            <CabinZoneHeader>
              <span>{cabinLabel}</span>
              <span>
                {cabinSeats.filter((s) => s.status === 'AVAILABLE').length} {t.common.open}
              </span>
            </CabinZoneHeader>

            {rows.map((rowNum) => {
              const rowSeats = cabinSeats
                .filter((s) => s.rowNumber === rowNum)
                .sort((a, b) => a.positionX - b.positionX);

              return (
                <SeatRowLine key={rowNum}>
                  <RowLabel aria-hidden="true">{rowNum}</RowLabel>
                  {rowSeats.map((seat) => {
                    const state = resolveVisualState(seat);
                    const disabled = state === 'booked' || state === 'held_other';
                    const isSelected = state === 'selected' || state === 'held_me';
                    return (
                      <SeatCellButton
                        key={seat.inventoryId}
                        ref={(node) => {
                          seatRefs.current[seat.inventoryId] = node;
                        }}
                        type="button"
                        $visualState={state}
                        $isSuite={cabin === 'FIRST'}
                        disabled={disabled}
                        aria-pressed={isSelected}
                        onKeyDown={handleSeatKeyDown(seat)}
                        onMouseEnter={() => onFocusSeat(seat)}
                        onFocus={() => onFocusSeat(seat)}
                        onClick={() => onToggleSeat(seat)}
                        aria-label={
                          locale === 'pt'
                            ? `Assento ${seat.seatNumber} ${formatSeatStatusLabel(seat.status)}`
                            : `Seat ${seat.seatNumber} ${seat.status}`
                        }
                      >
                        {seat.seatNumber}
                      </SeatCellButton>
                    );
                  })}
                  <RowLabel aria-hidden="true">{rowNum}</RowLabel>
                </SeatRowLine>
              );
            })}
          </CabinZoneBox>
        );
      })}

      {inspectedSeat && onInspectIn3D && (
        <div
          style={{
            position: 'sticky',
            bottom: 0,
            zIndex: 5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.85rem',
            padding: '0.85rem 1.05rem',
            borderRadius: '8px',
            background: 'var(--sb-card)',
            border: '1px solid var(--sb-copper)',
            boxShadow: '0 8px 20px rgba(14, 27, 42, 0.14)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <StatusBadge $tone="copper">
              <MonoData>{inspectedSeat.seatNumber}</MonoData>
            </StatusBadge>
            <strong style={{ fontSize: '0.86rem', color: 'var(--sb-ink)' }}>
              {formatCabinLabel(inspectedSeat.cabinClass, locale)}
            </strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--sb-ink-muted)' }}>
              {t.aircraft.seatSelected2dHint}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            {onViewWindowFromSeat &&
              (inspectedSeat.features.includes('WINDOW') ||
                inspectedSeat.columnLetter === 'A' ||
                inspectedSeat.columnLetter === 'K') && (
                <GhostButton
                  type="button"
                  onClick={() => onViewWindowFromSeat(inspectedSeat)}
                  style={{ padding: '0.5rem 0.9rem', fontSize: '0.78rem' }}
                >
                  <Eye size={14} aria-hidden="true" />
                  {t.aircraft.previewWindowCta}
                </GhostButton>
              )}
            <CopperButton
              type="button"
              onClick={() => onInspectIn3D(inspectedSeat)}
              style={{ padding: '0.5rem 0.95rem', fontSize: '0.78rem' }}
            >
              <Box size={14} aria-hidden="true" />
              {fmt(t.aircraft.inspectIn3dCta, { seat: inspectedSeat.seatNumber })}
              <ArrowRight size={14} aria-hidden="true" />
            </CopperButton>
          </div>
        </div>
      )}
    </DeckWrapper>
  );
}

import { describe, expect, it } from 'vitest';
import { buildFlightIcsContent } from './calendarExport';

describe('calendarExport', () => {
  it('generates RFC 5545 iCalendar output with UTC times, PNR, seat, and gate', () => {
    const ics = buildFlightIcsContent({
      bookingCode: 'DXB99K',
      flightNumber: 'SB 215',
      originCode: 'DXB',
      destinationCode: 'LAX',
      departureUtc: '2026-11-23T08:00:00Z',
      durationMinutes: 950,
      seatNumber: '12A',
      gate: 'A12',
      cabinClass: 'PREMIUM_ECONOMY',
      passengerName: 'Yuri Silva',
    });

    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('DTSTART:20261123T080000Z');
    expect(ics).toContain('DTEND:20261123T235000Z');
    expect(ics).toContain('SUMMARY:SB 215 · DXB → LAX');
    expect(ics).toContain('LOCATION:DXB Gate A12');
    expect(ics).toContain('PNR: DXB99K');
    expect(ics).toContain('Seat: 12A');
    expect(ics).toContain('END:VCALENDAR');
  });
});

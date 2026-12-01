export interface FlightCalendarEventInput {
  bookingCode: string;
  flightNumber: string;
  originCode: string;
  destinationCode: string;
  departureUtc: string;
  durationMinutes?: number;
  seatNumber?: string;
  gate?: string | null;
  cabinClass?: string;
  passengerName?: string;
}

function toIcsUtcStamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(
    date.getUTCHours()
  )}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`;
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

export function buildFlightIcsContent(input: FlightCalendarEventInput): string {
  const start = new Date(input.departureUtc);
  const safeStart = Number.isNaN(start.getTime()) ? new Date() : start;
  const durationMs = Math.max(60, input.durationMinutes ?? 420) * 60_000;
  const end = new Date(safeStart.getTime() + durationMs);
  const nowStamp = toIcsUtcStamp(new Date());

  const summary = `${input.flightNumber} · ${input.originCode} → ${input.destinationCode}`;
  const details = [
    `PNR: ${input.bookingCode}`,
    input.passengerName ? `Passenger: ${input.passengerName}` : null,
    input.seatNumber ? `Seat: ${input.seatNumber}` : null,
    input.cabinClass ? `Cabin: ${input.cabinClass}` : null,
    input.gate ? `Gate: ${input.gate}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Skybook Travel//Itinerary Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:skybook-${input.bookingCode}-${input.seatNumber ?? 'ITIN'}@skybook.travel`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${toIcsUtcStamp(safeStart)}`,
    `DTEND:${toIcsUtcStamp(end)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(`${input.originCode}${input.gate ? ` Gate ${input.gate}` : ''}`)}`,
    `DESCRIPTION:${escapeIcsText(details)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

export function downloadFlightIcs(input: FlightCalendarEventInput): void {
  const content = buildFlightIcsContent(input);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `skybook-${input.bookingCode}-${input.originCode}-${input.destinationCode}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

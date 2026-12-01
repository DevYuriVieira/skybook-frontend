import { PREVIEW_FLIGHTS_CATALOG } from '@/core/catalog/fleet';
import { useAuthStore } from '@/core/store/authStore';
import type {
  BoardingPass,
  CabinClass,
  Flight,
  Payment,
  PassengerInput,
  Reservation,
  Seat,
  UserProfile,
} from '@/core/types/api';
import { estimateSeatFare } from '@/shared/utils/fareEstimate';

const DEMO_STORE_KEY = 'skybook-demo-bookings';

interface DemoBookingStore {
  reservations: Record<string, Reservation>;
  passes: BoardingPass[];
}

function readStore(): DemoBookingStore {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return { reservations: {}, passes: [] };
  }
  try {
    const raw = window.sessionStorage.getItem(DEMO_STORE_KEY);
    if (!raw) {
      return { reservations: {}, passes: [] };
    }
    const parsed = JSON.parse(raw) as Partial<DemoBookingStore>;
    return {
      reservations: parsed.reservations ?? {},
      passes: Array.isArray(parsed.passes) ? parsed.passes : [],
    };
  } catch {
    return { reservations: {}, passes: [] };
  }
}

function writeStore(data: DemoBookingStore): void {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return;
  }
  try {
    window.sessionStorage.setItem(DEMO_STORE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota restrictions in private browsing
  }
}

export function isDemoId(id: string | undefined | null): boolean {
  return Boolean(id && id.startsWith('demo-'));
}

export function ensureDemoAuthSession(): void {
  const { token, setSession } = useAuthStore.getState();
  if (token) {
    return;
  }
  setSession('demo-guest-token', {
    id: 'demo-traveler-001',
    email: 'explorer@skybook.aero',
    fullName: 'Skybook Explorer',
    phone: '+1 555 019 4800',
    role: 'TRAVELER',
    createdAt: new Date().toISOString(),
  });
}

function computeDemoTotal(
  flight: Flight,
  cabinClass: CabinClass,
  passengersCount: number,
  seats?: Seat[]
): number {
  if (seats && seats.length > 0) {
    return seats.reduce(
      (sum, seat) => sum + estimateSeatFare(flight.basePrice, seat.cabinClass, seat.extraFee),
      0
    );
  }
  return Math.max(1, passengersCount) * estimateSeatFare(flight.basePrice, cabinClass, 0);
}

export interface CreateDemoReservationParams {
  flight: Flight;
  cabinClass: CabinClass;
  currency: string;
  mealPreference?: string;
  groundPrivilege?: string;
  passengers: PassengerInput[];
  selectedSeatObjects?: Seat[];
}

export function createDemoReservation({
  flight,
  cabinClass,
  currency,
  mealPreference,
  groundPrivilege,
  passengers,
  selectedSeatObjects,
}: CreateDemoReservationParams): Reservation {
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  const id = `demo-res-${Date.now()}-${suffix.toLowerCase()}`;
  const bookingCode = `SB${suffix}`;
  const totalAmount = computeDemoTotal(flight, cabinClass, passengers.length, selectedSeatObjects);

  const reservation: Reservation = {
    id,
    bookingCode,
    flightId: flight.id,
    cabinClass,
    status: 'AWAITING_PAYMENT',
    totalAmount,
    currency,
    mealPreference,
    groundPrivilege,
    expiresAt: new Date(Date.now() + 10 * 60_000).toISOString(),
    createdAt: new Date().toISOString(),
    passengers: passengers.map((p, idx) => ({
      id: `demo-pax-${idx + 1}-${suffix.toLowerCase()}`,
      seatNumber: p.seatNumber,
      cabinClass:
        selectedSeatObjects?.find((s) => s.seatNumber === p.seatNumber)?.cabinClass ?? cabinClass,
      fullName: p.fullName,
      documentNumber: p.documentNumber,
      birthDate: p.birthDate,
      nationality: p.nationality,
      email: p.email ?? null,
    })),
  };

  const store = readStore();
  store.reservations[id] = reservation;
  writeStore(store);
  return reservation;
}

export function getDemoReservation(reservationId: string): Reservation | null {
  const store = readStore();
  return store.reservations[reservationId] ?? null;
}

export function completeDemoPayment(
  reservationId: string,
  simulateFailure: boolean,
  idempotencyKey: string
): Payment {
  const store = readStore();
  const reservation = store.reservations[reservationId];
  const amount = reservation?.totalAmount ?? 1711;
  const currency = reservation?.currency ?? 'USD';

  if (simulateFailure) {
    return {
      id: `demo-pay-fail-${Date.now()}`,
      reservationId,
      idempotencyKey,
      amount,
      currency,
      provider: 'Skybook Demo Sandbox',
      providerReference: null,
      status: 'FAILED',
      failureReason: 'Demo card authorization declined by sandbox test switch. Switch back to Approve to continue.',
      sandboxMode: true,
      createdAt: new Date().toISOString(),
    };
  }

  if (reservation) {
    reservation.status = 'CONFIRMED';
    reservation.expiresAt = null;
    const flight =
      PREVIEW_FLIGHTS_CATALOG.find((f) => f.id === reservation.flightId) ??
      PREVIEW_FLIGHTS_CATALOG[0];

    const newPasses: BoardingPass[] = reservation.passengers.map((pax, idx) => {
      const passCode = `SB-${reservation.bookingCode}-${pax.seatNumber}`;
      return {
        id: `demo-bp-${reservation.id}-${idx + 1}`,
        reservationId: reservation.id,
        passCode,
        bookingCode: reservation.bookingCode,
        passengerName: pax.fullName,
        flightNumber: flight.flightNumber,
        originCode: flight.originCode,
        destinationCode: flight.destinationCode,
        departureUtc: flight.departureUtc,
        seatNumber: pax.seatNumber,
        cabinClass: pax.cabinClass,
        gate: flight.gate ?? 'A12',
        boardingGroup:
          pax.cabinClass === 'FIRST'
            ? 'GROUP 1'
            : pax.cabinClass === 'BUSINESS'
              ? 'GROUP 2'
              : 'GROUP 3',
        qrPayload: `SKYBOOK-V2|${passCode}|${reservation.bookingCode}|${flight.flightNumber}|${pax.seatNumber}|DEMO-HMAC256`,
        issuedAt: new Date().toISOString(),
      };
    });

    store.passes = [
      ...newPasses,
      ...store.passes.filter((existing) => existing.reservationId !== reservation.id),
    ];
    writeStore(store);
  }

  return {
    id: `demo-pay-ok-${Date.now()}`,
    reservationId,
    idempotencyKey,
    amount,
    currency,
    provider: 'Skybook Demo Sandbox',
    providerReference: `SB-TXN-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'SUCCEEDED',
    failureReason: null,
    sandboxMode: true,
    createdAt: new Date().toISOString(),
  };
}

export function listDemoPasses(reservationId?: string): BoardingPass[] {
  const { passes } = readStore();
  if (!reservationId) {
    return passes;
  }
  return passes.filter((p) => p.reservationId === reservationId);
}

export function listDemoReservations(): Reservation[] {
  const { reservations } = readStore();
  return Object.values(reservations).sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
  );
}

export function cancelDemoReservation(reservationId: string): Reservation {
  const store = readStore();
  const target = store.reservations[reservationId];
  if (!target) {
    throw new Error(`Demo reservation ${reservationId} not found.`);
  }
  const updated: Reservation = { ...target, status: 'CANCELLED', expiresAt: null };
  store.reservations[reservationId] = updated;
  store.passes = store.passes.filter((pass) => pass.reservationId !== reservationId);
  writeStore(store);
  return updated;
}

export function updateDemoProfile(input: { fullName: string; phone?: string }): UserProfile {
  const { user, updateUser } = useAuthStore.getState();
  const next: UserProfile = user
    ? { ...user, fullName: input.fullName, phone: input.phone ?? null }
    : {
        id: 'demo-traveler-001',
        email: 'explorer@skybook.aero',
        fullName: input.fullName,
        phone: input.phone ?? null,
        role: 'TRAVELER',
        createdAt: new Date().toISOString(),
      };
  updateUser(next);
  return next;
}

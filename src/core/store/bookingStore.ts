import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CabinClass, Flight } from '@/core/types/api';

export type TripType = 'ONE_WAY' | 'ROUND_TRIP';
export type MealPreference =
  | 'SEASONAL_TASTING'
  | 'PLANT_BASED'
  | 'HALAL_ARABIAN'
  | 'JAPANESE_KAISEKI'
  | 'MEDITERRANEAN';
export type GroundPrivilege = 'LOUNGE_ACCESS' | 'CHAUFFEUR_TRANSFER' | 'FAST_TRACK';

interface BookingState {
  tripType: TripType;
  returnDate: string;
  flightId: string | null;
  cabinClass: CabinClass;
  passengersCount: number;
  selectedSeats: string[];
  heldSeats: string[];
  holdExpiresAt: string | null;
  activeReservationId: string | null;
  outboundFlight: Flight | null;
  returnFlight: Flight | null;
  mealPreference: MealPreference;
  groundPrivilege: GroundPrivilege;
  setTripContext: (tripType: TripType, returnDate: string) => void;
  setFlightContext: (flightId: string, cabinClass: CabinClass, passengersCount: number) => void;
  setSelectedSeats: (seats: string[], holdExpiresAt: string | null, heldSeats?: string[]) => void;
  setActiveReservationId: (reservationId: string | null) => void;
  setOutboundFlight: (flight: Flight | null) => void;
  setReturnFlight: (flight: Flight | null) => void;
  setOnboardPreferences: (mealPreference: MealPreference, groundPrivilege: GroundPrivilege) => void;
  clearExpiredHold: () => void;
  resetBooking: () => void;
}

const memoryFallbackStorage = {
  getItem: () => null,
  setItem: () => undefined,
  removeItem: () => undefined,
};

function isHoldExpired(expiresAt: string | null): boolean {
  if (!expiresAt) return false;
  const ts = Date.parse(expiresAt);
  return Number.isFinite(ts) && ts <= Date.now();
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      tripType: 'ONE_WAY',
      returnDate: '',
      flightId: null,
      cabinClass: 'PREMIUM_ECONOMY',
      passengersCount: 1,
      selectedSeats: [],
      heldSeats: [],
      holdExpiresAt: null,
      activeReservationId: null,
      outboundFlight: null,
      returnFlight: null,
      mealPreference: 'SEASONAL_TASTING',
      groundPrivilege: 'LOUNGE_ACCESS',
      setTripContext: (tripType, returnDate) => set({ tripType, returnDate }),
      setFlightContext: (flightId, cabinClass, passengersCount) =>
        set((state) => {
          const flightChanged = state.flightId !== null && state.flightId !== flightId;
          return {
            flightId,
            cabinClass,
            passengersCount,
            ...(flightChanged
              ? { selectedSeats: [], heldSeats: [], holdExpiresAt: null }
              : {}),
          };
        }),
      setSelectedSeats: (selectedSeats, holdExpiresAt, heldSeats) =>
        set((state) => ({
          selectedSeats,
          holdExpiresAt,
          heldSeats: heldSeats ?? state.heldSeats,
        })),
      setActiveReservationId: (activeReservationId) => set({ activeReservationId }),
      setOutboundFlight: (outboundFlight) => set({ outboundFlight }),
      setReturnFlight: (returnFlight) => set({ returnFlight }),
      setOnboardPreferences: (mealPreference, groundPrivilege) =>
        set({ mealPreference, groundPrivilege }),
      clearExpiredHold: () =>
        set((state) =>
          isHoldExpired(state.holdExpiresAt)
            ? { holdExpiresAt: null, heldSeats: [] }
            : state
        ),
      resetBooking: () =>
        set({
          flightId: null,
          selectedSeats: [],
          heldSeats: [],
          holdExpiresAt: null,
          activeReservationId: null,
          outboundFlight: null,
          returnFlight: null,
          mealPreference: 'SEASONAL_TASTING',
          groundPrivilege: 'LOUNGE_ACCESS',
        }),
    }),
    {
      name: 'skybook-booking-session',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' && window.sessionStorage
          ? window.sessionStorage
          : memoryFallbackStorage
      ),
      onRehydrateStorage: () => (state) => {
        if (state && isHoldExpired(state.holdExpiresAt)) {
          state.clearExpiredHold();
        }
      },
    }
  )
);

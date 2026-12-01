import type { CabinClass } from '@/core/types/api';

const CABIN_DISPLAY_MULTIPLIERS: Record<CabinClass, number> = {
  ECONOMY: 1,
  PREMIUM_ECONOMY: 1.45,
  BUSINESS: 2.6,
  FIRST: 4.5,
};

/**
 * Display-only estimate before the backend computes the authoritative reservation total.
 */
export function estimateSeatFare(basePrice: number, cabinClass: CabinClass, extraFee: number): number {
  return Math.round(basePrice * CABIN_DISPLAY_MULTIPLIERS[cabinClass] + extraFee);
}

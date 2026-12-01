import { describe, expect, it } from 'vitest';
import { CHAPTERS } from '@/features/immersive-3d/sceneConfig';
import { estimateSeatFare } from './fareEstimate';
import { formatCabinLabel, formatCurrency, formatDuration } from './formatters';

describe('formatters and 3D scene chapters', () => {
  it('formats currency, duration, cabin labels, and seat fare estimates accurately', () => {
    expect(formatCurrency(1180, 'USD')).toBe('$1,180');
    expect(formatDuration(950)).toBe('15h 50m');
    expect(formatCabinLabel('FIRST')).toBe('First · The Residence');
    expect(estimateSeatFare(1000, 'PREMIUM_ECONOMY', 420)).toBe(1870);
  });

  it('defines roofOpen correctly for exterior vs cutaway views', () => {
    expect(CHAPTERS.CRUISE.roofOpen).toBe(false);
    expect(CHAPTERS.CUTAWAY.roofOpen).toBe(true);
    expect(CHAPTERS.RESIDENCE_BEDROOM.roofOpen).toBe(true);
    expect(CHAPTERS.WINDOW_PASS.roofOpen).toBe(false);
  });
});

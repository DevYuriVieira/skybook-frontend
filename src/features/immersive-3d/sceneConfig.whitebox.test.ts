import { describe, it, expect } from 'vitest';
import { CHAPTERS, CHAPTER_SEQUENCE, buildPreviewSeats, buildB777PreviewSeats } from './sceneConfig';

describe('sceneConfig white-box 3D aircraft & chapter invariants', () => {
  it('generates 66 unique A380 preview seats across 4 cabins with finite 3D coordinates', () => {
    const seats = buildPreviewSeats();
    expect(seats).toHaveLength(66);

    const seatNumbers = new Set(seats.map((s) => s.seatNumber));
    expect(seatNumbers.size).toBe(66);

    const cabins = new Set(seats.map((s) => s.cabinClass));
    expect(cabins).toEqual(new Set(['FIRST', 'BUSINESS', 'PREMIUM_ECONOMY', 'ECONOMY']));

    for (const s of seats) {
      expect(Number.isFinite(s.positionX)).toBe(true);
      expect(Number.isFinite(s.positionY)).toBe(true);
      expect(Number.isFinite(s.positionZ)).toBe(true);
    }
  });

  it('generates 76 complete B777-300ER single-deck seats with finite coordinates, 1A/2A Business suites, and no half-empty rows', () => {
    const seats = buildB777PreviewSeats();
    expect(seats).toHaveLength(76);

    const seatNumbers = new Set(seats.map((s) => s.seatNumber));
    expect(seatNumbers.size).toBe(76);

    const cabins = new Set(seats.map((s) => s.cabinClass));
    expect(cabins).toEqual(new Set(['BUSINESS', 'PREMIUM_ECONOMY', 'ECONOMY']));

    expect(seats.find((s) => s.seatNumber === '1A')?.cabinClass).toBe('BUSINESS');
    expect(seats.find((s) => s.seatNumber === '2A')?.cabinClass).toBe('BUSINESS');

    const countsByRow = new Map<number, number>();
    for (const s of seats) {
      expect(Number.isFinite(s.positionX)).toBe(true);
      expect(Number.isFinite(s.positionY)).toBe(true);
      expect(Number.isFinite(s.positionZ)).toBe(true);
      countsByRow.set(s.rowNumber, (countsByRow.get(s.rowNumber) ?? 0) + 1);
    }
    for (let r = 1; r <= 6; r += 1) expect(countsByRow.get(r)).toBe(4);
    for (let r = 8; r <= 11; r += 1) expect(countsByRow.get(r)).toBe(6);
    for (let r = 14; r <= 17; r += 1) expect(countsByRow.get(r)).toBe(7);
  });

  it('defines valid camera vectors and FOV bounds for all 8 scene chapters', () => {
    expect(CHAPTER_SEQUENCE).toHaveLength(8);
    for (const chapterId of CHAPTER_SEQUENCE) {
      const def = CHAPTERS[chapterId];
      expect(def.fov).toBeGreaterThanOrEqual(20);
      expect(def.fov).toBeLessThanOrEqual(80);
      expect(def.position.every(Number.isFinite)).toBe(true);
      expect(def.target.every(Number.isFinite)).toBe(true);
    }
  });
});

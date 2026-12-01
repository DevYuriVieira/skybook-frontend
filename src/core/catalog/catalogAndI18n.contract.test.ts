import { afterEach, describe, expect, it } from 'vitest';
import { renderHook } from '@testing-library/react';
import { BEYOND_FLIGHT_STORIES, DESTINATION_COLLECTIONS } from './collections';
import { DESTINATIONS, FEATURED_HERO_CODES, getDestinationByCode } from './destinations';
import { AIRCRAFT_FLEET, CABIN_COMPARISON } from './fleet';
import { EDITORIAL_MEDIA } from './media';
import { DESTINATIONS_PT } from '@/core/i18n/catalogTranslations.pt';
import { getHeroSlideCopy } from '@/core/i18n/heroSlides';
import { useLocaleStore } from '@/core/i18n/localeStore';
import { translationsEn } from '@/core/i18n/translations.en';
import { translationsPt } from '@/core/i18n/translations.pt';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { formatTemplate } from '@/core/i18n/useTranslation';

function collectLeafEntries(node: object, prefix = ''): Map<string, string> {
  const result = new Map<string, string>();
  for (const [key, value] of Object.entries(node)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      result.set(path, value);
    } else if (value && typeof value === 'object') {
      for (const [nestedKey, nestedVal] of collectLeafEntries(value, path)) {
        result.set(nestedKey, nestedVal);
      }
    }
  }
  return result;
}

function extractPlaceholders(text: string): string[] {
  return [...text.matchAll(/\{([a-zA-Z0-9_]+)\}/g)].map((m) => m[1]).sort();
}

describe('Catalog integrity & 100% EN/PT i18n parity contract tests', () => {
  afterEach(() => {
    useLocaleStore.getState().setLocale('en');
  });

  it('contains all 20 global destinations including Eurasia, Middle East and Oceania additions with valid metadata', () => {
    expect(DESTINATIONS).toHaveLength(20);
    const codes = DESTINATIONS.map((d) => d.code);
    expect(new Set(codes).size).toBe(20);
    expect(codes).toEqual(
      expect.arrayContaining(['DOH', 'RUH', 'AKL', 'OOL', 'HND', 'CDG', 'DXB', 'GRU', 'PVG', 'ICN', 'KRK', 'SVO'])
    );

    for (const dest of DESTINATIONS) {
      expect(dest.code).toMatch(/^[A-Z]{3}$/);
      expect(dest.lat).toBeGreaterThanOrEqual(-90);
      expect(dest.lat).toBeLessThanOrEqual(90);
      expect(dest.lng).toBeGreaterThanOrEqual(-180);
      expect(dest.lng).toBeLessThanOrEqual(180);
      expect(dest.landmarks.length).toBeGreaterThan(0);
      expect(dest.experiences.length).toBeGreaterThan(0);
      expect(dest.heroImage.src).toBeTruthy();
      expect(dest.secondaryImage.src).toBeTruthy();
      const guideImages = [
        dest.heroImage.src,
        dest.secondaryImage.src,
        ...dest.experiences.map((exp) => exp.image.src),
      ];
      expect(new Set(guideImages).size, `Duplicate guide media in ${dest.code}`).toBe(guideImages.length);
      expect(getDestinationByCode(dest.code.toLowerCase())?.code).toBe(dest.code);

      const ptPatch = DESTINATIONS_PT[dest.code];
      expect(ptPatch, `Missing PT guide patch for ${dest.code}`).toBeDefined();
      expect(ptPatch.architecturalNote?.trim().length, `Missing PT architecturalNote for ${dest.code}`).toBeGreaterThan(0);
      expect(ptPatch.landmarks?.length, `Mismatched PT landmarks count for ${dest.code}`).toBe(dest.landmarks.length);
      expect(ptPatch.experiences?.length, `Mismatched PT experiences count for ${dest.code}`).toBe(dest.experiences.length);
    }

    expect(getDestinationByCode(null)).toBeUndefined();
    expect(getDestinationByCode('ZZZ')).toBeUndefined();
  });

  it('guarantees zero repeated guide media across all 20 destinations and verifies valid local image specs', () => {
    const heroSrcs = DESTINATIONS.map((d) => d.heroImage.src);
    const secondarySrcs = DESTINATIONS.map((d) => d.secondaryImage.src);
    const expSrcs = DESTINATIONS.flatMap((d) => d.experiences.map((exp) => exp.image.src));
    const allGuideSrcs = [...heroSrcs, ...secondarySrcs, ...expSrcs];

    expect(new Set(heroSrcs).size, 'Duplicate heroImage across destinations').toBe(heroSrcs.length);
    expect(new Set(secondarySrcs).size, 'Duplicate secondaryImage across destinations').toBe(secondarySrcs.length);
    expect(new Set(expSrcs).size, 'Duplicate experience image across destinations').toBe(expSrcs.length);
    expect(new Set(allGuideSrcs).size, 'Cross-slot image collision across destination guides').toBe(allGuideSrcs.length);

    const reservedGenericSrcs = new Set<string>([
      EDITORIAL_MEDIA.collectionArchitecture.src,
      EDITORIAL_MEDIA.collectionHorizons.src,
      EDITORIAL_MEDIA.collectionCulinary.src,
      EDITORIAL_MEDIA.authEditorial.src,
    ]);
    for (const src of allGuideSrcs) {
      expect(reservedGenericSrcs.has(src), `Generic image leaked into guide: ${src}`).toBe(false);
    }

    for (const [key, asset] of Object.entries(EDITORIAL_MEDIA)) {
      expect(asset.src, `Invalid image path format for ${key}`).toMatch(/^\/images\/[a-z0-9-]+\.jpg$/);
      expect(asset.alt.trim().length, `Missing alt text for ${key}`).toBeGreaterThan(10);
    }
  });

  it('maintains referential integrity across collections, beyond stories, fleet specs, and hero slides', () => {
    for (const col of DESTINATION_COLLECTIONS) {
      expect(col.destinationCodes.length).toBeGreaterThan(0);
      for (const code of col.destinationCodes) {
        expect(getDestinationByCode(code)).toBeDefined();
      }
    }
    for (const story of BEYOND_FLIGHT_STORIES) {
      expect(getDestinationByCode(story.destinationCode)).toBeDefined();
    }
    expect(AIRCRAFT_FLEET.length).toBeGreaterThanOrEqual(2);
    expect(CABIN_COMPARISON.map((c) => c.cabinClass)).toEqual([
      'ECONOMY',
      'PREMIUM_ECONOMY',
      'BUSINESS',
      'FIRST',
    ]);
    for (const code of FEATURED_HERO_CODES) {
      expect(getHeroSlideCopy(code, 'en').titleLead).toBeTruthy();
      expect(getHeroSlideCopy(code, 'pt').titleLead).toBeTruthy();
    }
    expect(getHeroSlideCopy('UNKNOWN', 'en')).toEqual(getHeroSlideCopy('HND', 'en'));
  });

  it('enforces exact recursive translation key parity and matching placeholders between EN and PT', () => {
    const enLeaves = collectLeafEntries(translationsEn);
    const ptLeaves = collectLeafEntries(translationsPt);

    expect([...enLeaves.keys()].sort()).toEqual([...ptLeaves.keys()].sort());
    for (const [key, enValue] of enLeaves) {
      const ptValue = ptLeaves.get(key) ?? '';
      expect(ptValue.trim().length, `Empty PT key: ${key}`).toBeGreaterThan(0);
      expect(extractPlaceholders(ptValue), `Mismatched vars in key: ${key}`).toEqual(
        extractPlaceholders(enValue)
      );
    }

    expect(formatTemplate('Explore {city} ({code})', { city: 'Doha', code: 'DOH' })).toBe('Explore Doha (DOH)');
  });

  it('localizes destinations, collections, and fleet dynamically via useLocalizedCatalog', () => {
    useLocaleStore.getState().setLocale('en');
    const enHook = renderHook(() => useLocalizedCatalog());
    expect(enHook.result.current.getDestination('HND')?.city).toBe('Tokyo');
    expect(enHook.result.current.collections[0]?.title).toBe('Architectural Capitals');

    useLocaleStore.getState().setLocale('pt');
    const ptHook = renderHook(() => useLocalizedCatalog());
    expect(ptHook.result.current.getDestination('HND')?.city).toBe('Tóquio');
    expect(ptHook.result.current.getDestination('HND')?.country).toBe('Japão');
    expect(ptHook.result.current.aircraftFleet.length).toBe(AIRCRAFT_FLEET.length);
    expect(ptHook.result.current.beyondStories.length).toBe(BEYOND_FLIGHT_STORIES.length);
  });
});

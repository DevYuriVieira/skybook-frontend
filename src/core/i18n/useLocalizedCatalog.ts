import { useCallback, useMemo } from 'react';
import { BEYOND_FLIGHT_STORIES, DESTINATION_COLLECTIONS } from '@/core/catalog/collections';
import { DESTINATIONS, type DestinationGuide } from '@/core/catalog/destinations';
import { AIRCRAFT_FLEET, CABIN_COMPARISON } from '@/core/catalog/fleet';
import {
  BEYOND_STORIES_PT,
  CABIN_SPECS_PT,
  COLLECTIONS_PT,
  DESTINATIONS_PT,
  FLEET_PT,
} from './catalogTranslations.pt';
import { useLocaleStore } from './localeStore';

export function useLocalizedCatalog() {
  const locale = useLocaleStore((s) => s.locale);
  const isPt = locale === 'pt';

  const destinations: DestinationGuide[] = useMemo(() => {
    if (!isPt) {
      return DESTINATIONS;
    }
    return DESTINATIONS.map((dest) => {
      const patch = DESTINATIONS_PT[dest.code];
      if (!patch) {
        return dest;
      }
      return {
        ...dest,
        city: patch.city ?? dest.city,
        country: patch.country ?? dest.country,
        airportName: patch.airportName ?? dest.airportName,
        bestSeason: patch.bestSeason ?? dest.bestSeason,
        editorialTagline: patch.editorialTagline ?? dest.editorialTagline,
        summary: patch.summary ?? dest.summary,
        architecturalNote: patch.architecturalNote ?? dest.architecturalNote,
        landmarks: patch.landmarks ?? dest.landmarks,
        experiences: patch.experiences
          ? dest.experiences.map((exp, idx) => ({
              ...exp,
              ...(patch.experiences?.[idx] ?? {}),
            }))
          : dest.experiences,
      };
    });
  }, [isPt]);

  const getDestination = useCallback(
    (code?: string | null) => {
      if (!code) return undefined;
      return destinations.find((d) => d.code.toUpperCase() === code.toUpperCase());
    },
    [destinations]
  );

  const collections = useMemo(() => {
    if (!isPt) return DESTINATION_COLLECTIONS;
    return DESTINATION_COLLECTIONS.map((col) => ({
      ...col,
      ...(COLLECTIONS_PT[col.slug] ?? {}),
    }));
  }, [isPt]);

  const beyondStories = useMemo(() => {
    if (!isPt) return BEYOND_FLIGHT_STORIES;
    return BEYOND_FLIGHT_STORIES.map((story) => ({
      ...story,
      ...(BEYOND_STORIES_PT[story.id] ?? {}),
    }));
  }, [isPt]);

  const aircraftFleet = useMemo(() => {
    if (!isPt) return AIRCRAFT_FLEET;
    return AIRCRAFT_FLEET.map((item) => ({
      ...item,
      ...(FLEET_PT[item.id] ?? {}),
    }));
  }, [isPt]);

  const cabinComparison = useMemo(() => {
    if (!isPt) return CABIN_COMPARISON;
    return CABIN_COMPARISON.map((spec) => ({
      ...spec,
      ...(CABIN_SPECS_PT[spec.cabinClass] ?? {}),
    }));
  }, [isPt]);

  return {
    locale,
    destinations,
    getDestination,
    collections,
    beyondStories,
    aircraftFleet,
    cabinComparison,
  };
}

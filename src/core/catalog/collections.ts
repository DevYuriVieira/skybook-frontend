import { EDITORIAL_MEDIA, type MediaAsset } from './media';

export interface DestinationCollection {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  destinationCodes: string[];
  image: MediaAsset;
}

export interface BeyondStory {
  id: string;
  category: string;
  title: string;
  location: string;
  destinationCode: string;
  excerpt: string;
  image: MediaAsset;
}

export const DESTINATION_COLLECTIONS: DestinationCollection[] = [
  {
    slug: 'architectural-capitals',
    eyebrow: 'Collection 01',
    title: 'Architectural Capitals',
    description:
      'Cities shaped by landmark museums, disciplined stonework, and contemporary concrete pavilions.',
    destinationCodes: ['HND', 'CDG', 'LHR', 'JFK', 'GRU', 'SIN', 'ZRH', 'DOH', 'RUH', 'PVG', 'ICN', 'KRK', 'SVO'],
    image: EDITORIAL_MEDIA.collectionArchitecture,
  },
  {
    slug: 'desert-coastal-horizons',
    eyebrow: 'Collection 02',
    title: 'Coastal & Desert Horizons',
    description:
      'Sunlit ocean cliffs, calm maritime air corridors, and tranquil limestone desert sanctuaries.',
    destinationCodes: ['DXB', 'DOH', 'RUH', 'LAX', 'SYD', 'AKL', 'OOL', 'LIS'],
    image: EDITORIAL_MEDIA.collectionHorizons,
  },
  {
    slug: 'culinary-icons',
    eyebrow: 'Collection 03',
    title: 'Culinary & Cultural Icons',
    description:
      'Seasonal tasting counters, historic food markets, and neighborhood dining rooms worth crossing oceans for.',
    destinationCodes: ['HND', 'CDG', 'JFK', 'GRU', 'FCO', 'SIN', 'LIS', 'AKL', 'PVG', 'ICN', 'KRK'],
    image: EDITORIAL_MEDIA.collectionCulinary,
  },
];

export const BEYOND_FLIGHT_STORIES: BeyondStory[] = [
  {
    id: 'gastronomy-tokyo',
    category: 'Gastronomy',
    title: 'Intimate Counter Dining After Arrival',
    location: 'Tokyo · HND',
    destinationCode: 'HND',
    excerpt:
      'Transition gently from flight to table with curated reservations at eight-seat seasonal kitchens in Minami-Aoyama.',
    image: EDITORIAL_MEDIA.expGastronomy,
  },
  {
    id: 'sanctuary-dubai',
    category: 'Architecture & Stay',
    title: 'Limestone Courtyards Beyond the Skyline',
    location: 'Dubai · DXB',
    destinationCode: 'DXB',
    excerpt:
      'Quiet reflecting pools and shaded colonnades designed for unhurried recovery between long-haul legs.',
    image: EDITORIAL_MEDIA.expHotel,
  },
  {
    id: 'coast-losangeles',
    category: 'Coastal Escape',
    title: 'Late-Afternoon Light Along Secluded Coves',
    location: 'Los Angeles · LAX',
    destinationCode: 'LAX',
    excerpt:
      'Leave the terminal behind and reach pale-sand Pacific bluffs before the coastal marine layer clears.',
    image: EDITORIAL_MEDIA.expBeach,
  },
  {
    id: 'alpine-horizon',
    category: 'Natural Landscapes',
    title: 'First Light Over High Ridges & Valleys',
    location: 'Regional Excursions',
    destinationCode: 'CDG',
    excerpt:
      'Seamless rail and private-car extensions from major European hubs straight into serene alpine terrain.',
    image: EDITORIAL_MEDIA.expLandscape,
  },
];

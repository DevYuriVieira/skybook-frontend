import type { CabinClass, Flight, Seat } from '@/core/types/api';

export type SceneChapter =
  | 'CRUISE'
  | 'CUTAWAY'
  | 'PREMIUM_ECONOMY'
  | 'BUSINESS'
  | 'RESIDENCE_CORRIDOR'
  | 'RESIDENCE_BEDROOM'
  | 'RESIDENCE_SHOWER'
  | 'WINDOW_PASS';

export type WindowZone = 'forward' | 'wing' | 'aft';
export type WindowSide = 'port' | 'starboard';

export interface WindowZoneSpec {
  id: WindowZone;
  wallZ: number;
  position: [number, number, number];
  target: [number, number, number];
}

export const WINDOW_ZONES: Record<WindowZone, WindowZoneSpec> = {
  forward: {
    id: 'forward',
    wallZ: -8.2,
    position: [-1.42, 1.9, -8.45],
    target: [-20.0, -0.55, -5.75],
  },
  wing: {
    id: 'wing',
    wallZ: 3.85,
    position: [-1.42, 1.9, 3.6],
    target: [-19.5, -0.62, 6.9],
  },
  aft: {
    id: 'aft',
    wallZ: 9.8,
    position: [-1.42, 1.9, 10.1],
    target: [-19.5, -0.68, 6.7],
  },
};

export interface ChapterDefinition {
  id: SceneChapter;
  shortLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  roofOpen: boolean;
  showWindowFrame: boolean;
}

export const CHAPTERS: Record<SceneChapter, ChapterDefinition> = {
  CRUISE: {
    id: 'CRUISE',
    shortLabel: 'Cruise',
    eyebrow: 'AIRBUS A380-800 PRESTIGE · 39,000 FT',
    title: 'Skybook',
    subtitle: 'Double-deck flagship soaring above the clouds. Select any cabin below.',
    position: [54, 13.5, -42],
    target: [0, 0.6, 1.5],
    fov: 38,
    roofOpen: false,
    showWindowFrame: false,
  },
  CUTAWAY: {
    id: 'CUTAWAY',
    shortLabel: 'Cutaway',
    eyebrow: 'ARCHITECTURAL DECK PLAN',
    title: 'Four Bespoke Cabins',
    subtitle: 'Hover any seat to inspect spacing, amenities, and live availability.',
    position: [4.2, 36.5, -0.5],
    target: [0, 0, -0.5],
    fov: 40,
    roofOpen: true,
    showWindowFrame: false,
  },
  PREMIUM_ECONOMY: {
    id: 'PREMIUM_ECONOMY',
    shortLabel: 'Premium Economy',
    eyebrow: 'ROWS 10 – 12 · EXTRA LEGROOM',
    title: 'Premium Economy',
    subtitle: 'Sculpted recliners, winged headrests, and panoramic wing views.',
    position: [4.8, 4.0, 6.2],
    target: [-0.8, 0.35, 3.6],
    fov: 36,
    roofOpen: true,
    showWindowFrame: false,
  },
  BUSINESS: {
    id: 'BUSINESS',
    shortLabel: 'Business',
    eyebrow: 'ROWS 4 – 7 · DIRECT AISLE ACCESS',
    title: 'Business Suite',
    subtitle: 'Private lie-flat shells finished in warm champagne and espresso oak.',
    position: [5.4, 4.4, -1.1],
    target: [-0.2, 0.35, -4.6],
    fov: 36,
    roofOpen: true,
    showWindowFrame: false,
  },
  RESIDENCE_CORRIDOR: {
    id: 'RESIDENCE_CORRIDOR',
    shortLabel: 'Corridor',
    eyebrow: 'FORWARD UPPER DECK',
    title: 'Private Entrance',
    subtitle: 'Warm architectural paneling leading exclusively to The Residence.',
    position: [0, 1.15, -9.8],
    target: [0, 0.9, -15.5],
    fov: 46,
    roofOpen: false,
    showWindowFrame: false,
  },
  RESIDENCE_BEDROOM: {
    id: 'RESIDENCE_BEDROOM',
    shortLabel: 'The Residence',
    eyebrow: 'THREE-ROOM PRIVATE SUITE',
    title: 'The Residence',
    subtitle: 'Full double bed, ambient underglow, and curated luxury suite.',
    position: [-0.88, 2.15, -12.78],
    target: [-2.02, 0.52, -14.65],
    fov: 48,
    roofOpen: true,
    showWindowFrame: false,
  },
  RESIDENCE_SHOWER: {
    id: 'RESIDENCE_SHOWER',
    shortLabel: 'Private Shower',
    eyebrow: 'EN-SUITE MARBLE SPA',
    title: 'In-Flight Shower',
    subtitle: 'Travertine stone, frameless glass enclosure, and daylight window.',
    position: [-1.45, 1.18, -9.65],
    target: [-2.12, 0.95, -12.0],
    fov: 50,
    roofOpen: true,
    showWindowFrame: false,
  },
  WINDOW_PASS: {
    id: 'WINDOW_PASS',
    shortLabel: 'Window & Pass',
    eyebrow: 'SEAT PERSPECTIVE',
    title: 'Window View',
    subtitle: 'Your live view above the clouds with instant digital boarding pass.',
    position: [-1.42, 1.90, 3.60],
    target: [-19.5, -0.62, 6.90],
    fov: 48,
    roofOpen: false,
    showWindowFrame: true,
  },
};

export const CHAPTER_SEQUENCE: SceneChapter[] = [
  'CRUISE',
  'CUTAWAY',
  'PREMIUM_ECONOMY',
  'BUSINESS',
  'RESIDENCE_CORRIDOR',
  'RESIDENCE_BEDROOM',
  'RESIDENCE_SHOWER',
  'WINDOW_PASS',
];

export const PREVIEW_FLIGHT: Flight = {
  id: '33333333-3333-3333-3333-333333333301',
  flightNumber: 'SB 215',
  airlineCode: 'SB',
  airlineName: 'Skybook Royal Airways',
  aircraftModel: 'A380-800 Prestige',
  hasResidenceSuite: true,
  originCode: 'DXB',
  originCity: 'Dubai',
  destinationCode: 'LAX',
  destinationCity: 'Los Angeles',
  departureUtc: new Date(Date.now() + 2 * 86_400_000).toISOString(),
  arrivalUtc: new Date(Date.now() + 2 * 86_400_000 + 950 * 60_000).toISOString(),
  durationMinutes: 950,
  stops: 0,
  basePrice: 1180,
  cabinPrice: 1711,
  cabinClass: 'PREMIUM_ECONOMY',
  currency: 'USD',
  status: 'SCHEDULED',
  gate: 'A12',
  availableSeats: 58,
};

export function buildPreviewSeats(): Seat[] {
  const booked = new Set(['4A', '5K', '11B', '15D', '16A', '17G']);
  const seats: Seat[] = [];
  let idx = 1;

  const push = (
    seatNumber: string,
    cabinClass: CabinClass,
    rowNumber: number,
    columnLetter: string,
    positionX: number,
    positionZ: number,
    extraFee: number,
    features: string[]
  ) => {
    seats.push({
      inventoryId: `preview-${idx++}`,
      seatNumber,
      cabinClass,
      rowNumber,
      columnLetter,
      positionX,
      positionY: 0,
      positionZ,
      extraFee,
      features,
      restrictions: rowNumber === 15 ? ['EXIT_ROW'] : [],
      status: booked.has(seatNumber) ? 'BOOKED' : 'AVAILABLE',
      heldByCurrentUser: false,
      holdExpiresAt: null,
    });
  };

  push('1A', 'FIRST', 1, 'A', -1.8, -14.0, 3200, ['THE_RESIDENCE', 'PRIVATE_SHOWER', 'DOUBLE_BED', 'WINDOW']);
  push('1K', 'FIRST', 1, 'K', 1.8, -14.0, 3200, ['THE_RESIDENCE', 'PRIVATE_SHOWER', 'DOUBLE_BED', 'WINDOW']);
  push('2A', 'FIRST', 2, 'A', -1.8, -11.0, 2600, ['FIRST_SUITE', 'LIE_FLAT', 'WINDOW']);
  push('2K', 'FIRST', 2, 'K', 1.8, -11.0, 2600, ['FIRST_SUITE', 'LIE_FLAT', 'WINDOW']);

  const bizCols: Array<[string, number]> = [['A', -2.1], ['D', -0.65], ['G', 0.65], ['K', 2.1]];
  for (let r = 4; r <= 7; r += 1) {
    for (const [letter, px] of bizCols) {
      push(`${r}${letter}`, 'BUSINESS', r, letter, px, -7.5 + (r - 4) * 2.1, 1250, [
        'LIE_FLAT',
        'DIRECT_AISLE',
        ...(letter === 'A' || letter === 'K' ? ['WINDOW'] : []),
      ]);
    }
  }

  const premCols: Array<[string, number]> = [
    ['A', -2.35], ['B', -1.55], ['D', -0.45], ['G', 0.45], ['J', 1.55], ['K', 2.35],
  ];
  for (let r = 10; r <= 12; r += 1) {
    for (const [letter, px] of premCols) {
      push(`${r}${letter}`, 'PREMIUM_ECONOMY', r, letter, px, 2.0 + (r - 10) * 1.45, 420, [
        'EXTRA_LEGROOM',
        'RECLINE',
        ...(letter === 'A' || letter === 'K' ? ['WINDOW'] : []),
      ]);
    }
  }

  const ecoCols: Array<[string, number]> = [
    ['A', -2.45], ['B', -1.75], ['D', -0.75], ['E', 0], ['G', 0.75], ['J', 1.75], ['K', 2.45],
  ];
  for (let r = 15; r <= 18; r += 1) {
    for (const [letter, px] of ecoCols) {
      push(`${r}${letter}`, 'ECONOMY', r, letter, px, 7.5 + (r - 15) * 1.15, letter === 'A' || letter === 'K' ? 45 : 0, [
        letter === 'A' || letter === 'K' ? 'WINDOW' : 'STANDARD',
      ]);
    }
  }

  return seats;
}

export function buildB777PreviewSeats(): Seat[] {
  const booked = new Set(['2A', '4K', '9B', '14D', '15A', '16G', '17K']);
  const seats: Seat[] = [];
  let idx = 100;

  const push = (
    seatNumber: string,
    cabinClass: CabinClass,
    rowNumber: number,
    columnLetter: string,
    positionX: number,
    positionZ: number,
    extraFee: number,
    features: string[]
  ) => {
    seats.push({
      inventoryId: `preview-b777-${idx++}`,
      seatNumber,
      cabinClass,
      rowNumber,
      columnLetter,
      positionX,
      positionY: 0,
      positionZ,
      extraFee,
      features,
      restrictions: rowNumber === 14 ? ['EXIT_ROW'] : rowNumber === 8 ? ['BULKHEAD'] : [],
      status: booked.has(seatNumber) ? 'BOOKED' : 'AVAILABLE',
      heldByCurrentUser: false,
      holdExpiresAt: null,
    });
  };

  const bizCols: Array<[string, number]> = [['A', -2.05], ['D', -0.65], ['G', 0.65], ['K', 2.05]];
  for (let r = 1; r <= 6; r += 1) {
    for (const [letter, px] of bizCols) {
      push(`${r}${letter}`, 'BUSINESS', r, letter, px, -12.6 + (r - 1) * 2.1, 1150, [
        'LIE_FLAT',
        'DIRECT_AISLE',
        ...(letter === 'A' || letter === 'K' ? ['WINDOW'] : []),
      ]);
    }
  }

  const premCols: Array<[string, number]> = [
    ['A', -2.3], ['B', -1.5], ['D', -0.45], ['G', 0.45], ['J', 1.5], ['K', 2.3],
  ];
  for (let r = 8; r <= 11; r += 1) {
    for (const [letter, px] of premCols) {
      push(`${r}${letter}`, 'PREMIUM_ECONOMY', r, letter, px, 0.65 + (r - 8) * 1.45, 390, [
        'EXTRA_LEGROOM',
        'RECLINE',
        ...(letter === 'A' || letter === 'K' ? ['WINDOW'] : []),
      ]);
    }
  }

  const ecoCols: Array<[string, number]> = [
    ['A', -2.4], ['B', -1.7], ['D', -0.72], ['E', 0], ['G', 0.72], ['J', 1.7], ['K', 2.4],
  ];
  for (let r = 14; r <= 17; r += 1) {
    for (const [letter, px] of ecoCols) {
      push(`${r}${letter}`, 'ECONOMY', r, letter, px, 7.15 + (r - 14) * 1.15, letter === 'A' || letter === 'K' ? 45 : 0, [
        letter === 'A' || letter === 'K' ? 'WINDOW' : 'STANDARD',
      ]);
    }
  }

  return seats;
}

import { EXTENDED_DESTINATIONS } from './destinationsExtended';
import { EURASIA_DESTINATIONS } from './destinationsEurasia';
import { EDITORIAL_MEDIA, type MediaAsset } from './media';

export type DestinationRegion = 'Asia' | 'Europe' | 'Middle East' | 'Americas' | 'Oceania';

export interface DestinationExperience {
  title: string;
  category: string;
  duration: string;
  summary: string;
  image: MediaAsset;
}

export interface DestinationLandmark {
  name: string;
  district: string;
  note: string;
}

export interface DestinationGuide {
  code: string;
  city: string;
  country: string;
  airportName: string;
  region: DestinationRegion;
  coordinatesLabel: string;
  lat: number;
  lng: number;
  timezone: string;
  bestSeason: string;
  avgTemp: string;
  editorialTagline: string;
  summary: string;
  architecturalNote: string;
  heroImage: MediaAsset;
  secondaryImage: MediaAsset;
  collections: string[];
  landmarks: DestinationLandmark[];
  experiences: DestinationExperience[];
}

export const PRIMARY_DESTINATIONS: DestinationGuide[] = [
  {
    code: 'HND',
    city: 'Tokyo',
    country: 'Japan',
    airportName: 'Tokyo Haneda International Airport',
    region: 'Asia',
    coordinatesLabel: '35.6762° N · 139.6503° E',
    lat: 35.5494,
    lng: 139.7798,
    timezone: 'Asia/Tokyo (UTC+9)',
    bestSeason: 'Oct – Nov & Mar – Apr',
    avgTemp: '16°C',
    editorialTagline: 'Precision architecture, quiet rituals, and luminous twilight horizons.',
    summary:
      'From timber-framed listening bars in Aoyama to concrete museums perched above Tokyo Bay, Japan’s capital rewards slow observation and effortless transit.',
    architecturalNote:
      'Pair Tadao Ando’s serene concrete geometry with cedar-scented ryokan courtyards tucked moments from Shibuya’s evening skyline.',
    heroImage: EDITORIAL_MEDIA.tokyo,
    secondaryImage: EDITORIAL_MEDIA.tokyoEditorial,
    collections: ['architectural-capitals', 'culinary-icons'],
    landmarks: [
      { name: 'Nezu Museum & Garden', district: 'Minami-Aoyama', note: 'Kengo Kuma bamboo canopy leading into a quiet bamboo moss sanctuary.' },
      { name: '21_21 Design Sight', district: 'Roppongi', note: 'Folded steel roof pavilion dedicated to contemporary industrial craft.' },
      { name: 'Hamarikyu Gardens', district: 'Chuo', note: 'Tidal seawater ponds framed against glass waterfront towers.' },
    ],
    experiences: [
      {
        title: 'Private Counter Kaiseki in Minami-Aoyama',
        category: 'Gastronomy',
        duration: '2.5 hours',
        summary: 'Eight seasonal courses served on handmade Bizen stoneware with curated sake pairings.',
        image: EDITORIAL_MEDIA.expGastronomy,
      },
      {
        title: 'Dawn View Beyond Hakone Ridge',
        category: 'Landscape',
        duration: 'Half day',
        summary: 'Chauffeured ascent to misty volcanic ridges and cedar hot-spring terraces.',
        image: EDITORIAL_MEDIA.expHakone,
      },
    ],
  },
  {
    code: 'CDG',
    city: 'Paris',
    country: 'France',
    airportName: 'Charles de Gaulle Airport',
    region: 'Europe',
    coordinatesLabel: '48.8566° N · 2.3522° E',
    lat: 49.0097,
    lng: 2.5479,
    timezone: 'Europe/Paris (UTC+1)',
    bestSeason: 'May – Jun & Sep – Oct',
    avgTemp: '18°C',
    editorialTagline: 'Limestone light along the Seine, private galleries, and timeless proportion.',
    summary:
      'Paris reveals its finest rhythm early in the morning — limestone boulevards warming in pale gold, private courtyards opening behind tall doors, and unhurried dining along the Left Bank.',
    architecturalNote:
      'Haussmann’s cream-stone facades meet I. M. Pei’s crystalline Louvre Pyramid and vaulted Belle Époque iron-and-glass salons across the Seine.',
    heroImage: EDITORIAL_MEDIA.paris,
    secondaryImage: EDITORIAL_MEDIA.parisEditorial,
    collections: ['architectural-capitals', 'culinary-icons'],
    landmarks: [
      { name: 'Musée du Louvre & Cour Napoléon', district: '1st Arrondissement', note: 'Renaissance stonework framing I. M. Pei’s twilight glass pyramid.' },
      { name: 'Palais-Royal Colonnades', district: '1st Arrondissement', note: 'Quiet gravel gardens bordered by 18th-century stone arcades.' },
      { name: 'Pont Alexandre III & Grand Palais', district: 'Seine', note: 'Golden-hour river perspective spanning Beaux-Arts limestone and vaulted glass.' },
    ],
    experiences: [
      {
        title: 'After-Hours Architecture Salon',
        category: 'Architecture',
        duration: '2 hours',
        summary: 'Curator-led walk beneath vaulted glass naves and historic limestone landmarks.',
        image: EDITORIAL_MEDIA.expParisArch,
      },
      {
        title: 'Belle Époque Grand Salon Tasting',
        category: 'Culinary',
        duration: '2 hours',
        summary: 'Market-driven French gastronomy beneath gilded arches and crystal chandeliers.',
        image: EDITORIAL_MEDIA.expParisDining,
      },
    ],
  },
  {
    code: 'DXB',
    city: 'Dubai',
    country: 'United Arab Emirates',
    airportName: 'Dubai International Airport',
    region: 'Middle East',
    coordinatesLabel: '25.2048° N · 55.2708° E',
    lat: 25.2532,
    lng: 55.3657,
    timezone: 'Asia/Dubai (UTC+4)',
    bestSeason: 'Nov – Mar',
    avgTemp: '24°C',
    editorialTagline: 'Where sculptural desert horizons meet maritime calm and global air corridors.',
    summary:
      'Beyond the skyline lies an unexpected world of tranquil desert architecture, limestone resort courtyards, and serene Arabian Gulf mornings.',
    architecturalNote:
      'Wind-tower heritage and contemporary travertine pavilions shape spaces built around shade, water reflections, and sunset light.',
    heroImage: EDITORIAL_MEDIA.dubai,
    secondaryImage: EDITORIAL_MEDIA.dubaiEditorial,
    collections: ['desert-coastal-horizons'],
    landmarks: [
      { name: 'Alserkal Avenue', district: 'Al Quoz', note: 'Industrial concrete warehouses transformed into design galleries and roasteries.' },
      { name: 'Jameel Arts Centre', district: 'Jaddaf Waterfront', note: 'Minimalist white-box contemporary galleries opening onto desert sculpture gardens.' },
      { name: 'Al Marmoom Conservation Reserve', district: 'Desert', note: 'Unfenced golden dunes less than forty minutes from the coast.' },
    ],
    experiences: [
      {
        title: 'Morning Courtyard Sanctuary Retreat',
        category: 'Hospitality',
        duration: 'Half day',
        summary: 'Private limestone suite access, cold-plunge reflecting pools, and desert botanicals.',
        image: EDITORIAL_MEDIA.expHotel,
      },
      {
        title: 'Private Departure Lounge & Airside Suite',
        category: 'Aviation',
        duration: 'Pre-flight',
        summary: 'Direct travertine lounge dining with calm runway horizons prior to boarding.',
        image: EDITORIAL_MEDIA.airportLounge,
      },
    ],
  },
  {
    code: 'LHR',
    city: 'London',
    country: 'United Kingdom',
    airportName: 'London Heathrow Airport',
    region: 'Europe',
    coordinatesLabel: '51.5072° N · 0.1276° W',
    lat: 51.47,
    lng: -0.4543,
    timezone: 'Europe/London (UTC+0)',
    bestSeason: 'May – Sep',
    avgTemp: '15°C',
    editorialTagline: 'Crisp river mist, Portland stone heritage, and contemporary design quarters.',
    summary:
      'London balances centuries-old stonework with kinetic cultural districts along the Thames, from South Bank galleries to Marylebone bookshops.',
    architecturalNote:
      'Portland limestone terraces anchor neighborhoods where Georgian symmetry coexists with steel-and-glass river landmarks.',
    heroImage: EDITORIAL_MEDIA.london,
    secondaryImage: EDITORIAL_MEDIA.londonEditorial,
    collections: ['architectural-capitals'],
    landmarks: [
      { name: 'Tate Modern Switch House', district: 'Bankside', note: 'Perforated brickwork tower overlooking St Paul’s across the river.' },
      { name: 'Marylebone High Street', district: 'West End', note: 'Independent bookshops, bespoke tailoring, and quiet neighborhood cafés.' },
      { name: 'Serpentine Pavilion', district: 'Kensington Gardens', note: 'Annual architectural commission set amidst mature parkland.' },
    ],
    experiences: [
      {
        title: 'Thames Architectural Morning Walk',
        category: 'Culture',
        duration: '3 hours',
        summary: 'Guided river route linking historic bridges with contemporary design studios.',
        image: EDITORIAL_MEDIA.expLondonThames,
      },
    ],
  },
  {
    code: 'JFK',
    city: 'New York',
    country: 'United States',
    airportName: 'John F. Kennedy International Airport',
    region: 'Americas',
    coordinatesLabel: '40.7128° N · 74.0060° W',
    lat: 40.6413,
    lng: -73.7781,
    timezone: 'America/New_York (UTC-5)',
    bestSeason: 'Apr – Jun & Sep – Nov',
    avgTemp: '17°C',
    editorialTagline: 'Vertical granite horizons, harbor twilight, and boundless creative energy.',
    summary:
      'Cross the East River as late sunlight hits Art Deco limestone spires, then slip into quiet West Village dining rooms and Chelsea sculpture spaces.',
    architecturalNote:
      'Cast-iron SoHo lofts and soaring Midtown limestone towers form an unmatched living archive of twentieth-century architecture.',
    heroImage: EDITORIAL_MEDIA.newyork,
    secondaryImage: EDITORIAL_MEDIA.newyorkEditorial,
    collections: ['architectural-capitals', 'culinary-icons'],
    landmarks: [
      { name: 'Brooklyn Heights Promenade', district: 'Brooklyn', note: 'Unobstructed harbor vista facing Lower Manhattan’s limestone skyline.' },
      { name: 'Dia Chelsea', district: 'West Chelsea', note: 'Expansive skylit galleries dedicated to monumental minimalist installations.' },
      { name: 'The High Line North', district: 'Hudson Yards', note: 'Elevated meadow walkway threading between contemporary towers.' },
    ],
    experiences: [
      {
        title: 'Chef’s Table in Tribeca',
        category: 'Gastronomy',
        duration: '2.5 hours',
        summary: 'Tasting menu spotlighting Hudson Valley harvests and North Atlantic seafood.',
        image: EDITORIAL_MEDIA.expNycDining,
      },
    ],
  },
  {
    code: 'LAX',
    city: 'Los Angeles',
    country: 'United States',
    airportName: 'Los Angeles International Airport',
    region: 'Americas',
    coordinatesLabel: '34.0522° N · 118.2437° W',
    lat: 33.9416,
    lng: -118.4085,
    timezone: 'America/Los_Angeles (UTC-8)',
    bestSeason: 'Year-round (best Apr – Oct)',
    avgTemp: '22°C',
    editorialTagline: 'Pacific horizon light, mid-century residences, and effortless coastal pacing.',
    summary:
      'Los Angeles unfolds between canyon ridges and open Pacific coves — a city defined by golden light, modernist pavilions, and outdoor living.',
    architecturalNote:
      'Case Study glass-and-concrete homes blur the boundary between hillside terraces, ocean mist, and indoor serenity.',
    heroImage: EDITORIAL_MEDIA.losangeles,
    secondaryImage: EDITORIAL_MEDIA.losangelesEditorial,
    collections: ['desert-coastal-horizons'],
    landmarks: [
      { name: 'The Getty Center', district: 'Brentwood', note: 'Richard Meier travertine pavilions overlooking the Pacific coast.' },
      { name: 'Point Dume Cove', district: 'Malibu', note: 'Elevated coastal bluff descending to pale sand and calm surf.' },
      { name: 'Abbot Kinney Galleries', district: 'Venice', note: 'Independent ceramic studios, architectural boutiques, and coastal dining.' },
    ],
    experiences: [
      {
        title: 'Secluded Malibu Cove Afternoon',
        category: 'Coastal',
        duration: 'Half day',
        summary: 'Private coastal drive and quiet pale-sand cliffside picnic at golden hour.',
        image: EDITORIAL_MEDIA.expBeach,
      },
    ],
  },
  {
    code: 'GRU',
    city: 'Sao Paulo',
    country: 'Brazil',
    airportName: 'Sao Paulo/Guarulhos International Airport',
    region: 'Americas',
    coordinatesLabel: '23.5505° S · 46.6333° W',
    lat: -23.4356,
    lng: -46.4731,
    timezone: 'America/Sao_Paulo (UTC-3)',
    bestSeason: 'Apr – Sep',
    avgTemp: '21°C',
    editorialTagline: 'Brazilian modernism, tropical greenery, and South America’s culinary capital.',
    summary:
      'Bold raw-concrete architecture softens beneath Atlantic canopy in Jardins and Ibirapuera, anchored by one of the world’s most inventive food scenes.',
    architecturalNote:
      'Oscar Niemeyer’s sweeping curves and Lina Bo Bardi’s suspended concrete spans define an unmistakable architectural identity.',
    heroImage: EDITORIAL_MEDIA.saopaulo,
    secondaryImage: EDITORIAL_MEDIA.saopauloEditorial,
    collections: ['architectural-capitals', 'culinary-icons'],
    landmarks: [
      { name: 'MASP — Paulista Avenue', district: 'Bela Vista', note: 'Lina Bo Bardi’s iconic suspended glass-and-concrete gallery span.' },
      { name: 'Ibirapuera Marquee & OCA', district: 'Vila Mariana', note: 'Sculptural modernist pavilions linked inside expansive tropical parkland.' },
      { name: 'Pinacoteca & Luz Park', district: 'Centro', note: 'Restored brick galleries transformed with natural zenithal light.' },
    ],
    experiences: [
      {
        title: 'Contemporary Brazilian Tasting in Jardins',
        category: 'Gastronomy',
        duration: '2.5 hours',
        summary: 'Amazonian and Atlantic coast ingredients reinterpreted in a warm oak dining room.',
        image: EDITORIAL_MEDIA.expSpDining,
      },
    ],
  },
];

export const DESTINATIONS: DestinationGuide[] = [
  ...PRIMARY_DESTINATIONS,
  ...EXTENDED_DESTINATIONS,
  ...EURASIA_DESTINATIONS,
];

export const FEATURED_HERO_CODES = ['HND', 'DOH', 'RUH', 'AKL', 'CDG', 'FCO', 'SYD', 'LIS'] as const;

export function getDestinationByCode(code?: string | null): DestinationGuide | undefined {
  if (!code) return undefined;
  return DESTINATIONS.find((d) => d.code.toUpperCase() === code.toUpperCase());
}

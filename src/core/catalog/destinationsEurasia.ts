import type { DestinationGuide } from './destinations';
import { EDITORIAL_MEDIA } from './media';

export const EURASIA_DESTINATIONS: DestinationGuide[] = [
  {
    code: 'PVG',
    city: 'Shanghai',
    country: 'China',
    airportName: 'Shanghai Pudong International Airport',
    region: 'Asia',
    coordinatesLabel: '31.2304° N · 121.4737° E',
    lat: 31.1443,
    lng: 121.8083,
    timezone: 'Asia/Shanghai (UTC+8)',
    bestSeason: 'Apr – May & Sep – Nov',
    avgTemp: '17°C',
    editorialTagline: 'Futuristic Huangpu horizons, Art Deco Bund stone, and serene Ming-era water gardens.',
    summary:
      'Across the Huangpu River, 1930s Beaux-Arts granite promenades gaze directly at spiraling glass megatowers — while quiet canal towns wait less than an hour west.',
    architecturalNote:
      'Gensler’s spiraling Shanghai Tower converses with Art Deco limestone along The Bund and centuries-old Jiangnan courtyard timber pavilions.',
    heroImage: EDITORIAL_MEDIA.shanghai,
    secondaryImage: EDITORIAL_MEDIA.shanghaiEditorial,
    collections: ['architectural-capitals', 'culinary-icons'],
    landmarks: [
      { name: 'The Bund & Pudong Skyline', district: 'Huangpu Waterfront', note: 'Restored neoclassical banking palaces facing Lujiazui’s spiraling twilight towers.' },
      { name: 'Shanghai Tower & Jin Mao', district: 'Lujiazui', note: 'Double-skin twisting glass curtain wall rising beside stepped Art Deco geometry.' },
      { name: 'West Bund Art Museum', district: 'Xuhui Riverside', note: 'David Chipperfield limestone galleries anchoring Shanghai’s industrial riverside.' },
    ],
    experiences: [
      {
        title: 'Zhujiajiao Canal Pavilion & Private Boat',
        category: 'Heritage',
        duration: 'Half day',
        summary: 'Slip beneath stone Ming arch bridges and lantern-lit tea terraces along calm Jiangsu canals.',
        image: EDITORIAL_MEDIA.expShanghaiGarden,
      },
    ],
  },
  {
    code: 'ICN',
    city: 'Seoul',
    country: 'South Korea',
    airportName: 'Incheon International Airport',
    region: 'Asia',
    coordinatesLabel: '37.5665° N · 126.9780° E',
    lat: 37.4602,
    lng: 126.4407,
    timezone: 'Asia/Seoul (UTC+9)',
    bestSeason: 'Apr – Jun & Sep – Nov',
    avgTemp: '14°C',
    editorialTagline: 'Joseon palace timber pavilions, sculpted hanok eaves, and luminous Han River ridges.',
    summary:
      'Granite mountain ridges thread right through the capital, framing Joseon royal courtyards, understated gallery neighborhoods in Samcheong-dong, and Michelin-starred Korean tasting rooms.',
    architecturalNote:
      'Timber courtyard pavilions with sweeping ceramic roof curves sit effortlessly beside minimalist concrete galleries and glowing evening skyscrapers.',
    heroImage: EDITORIAL_MEDIA.seoul,
    secondaryImage: EDITORIAL_MEDIA.seoulEditorial,
    collections: ['architectural-capitals', 'culinary-icons'],
    landmarks: [
      { name: 'Bukchon Hanok Village', district: 'Jongno', note: 'Restored Joseon wooden courtyard homes aligned toward Namsan mountain twilight.' },
      { name: 'Changdeokgung Secret Garden', district: 'Waryong-dong', note: 'UNESCO royal cedar woodland encircling a calm lotus pavilion pond.' },
      { name: 'Leeum Museum of Art', district: 'Hannam-dong', note: 'Distinctive terracotta, concrete, and glass volumes by Botta, Nouvel, and Koolhaas.' },
    ],
    experiences: [
      {
        title: 'Changdeokgung Secret Garden & Royal Pavilion',
        category: 'Heritage',
        duration: '2.5 hours',
        summary: 'Morning walk beside tranquil lotus waters and six-century Joseon timber craftsmanship.',
        image: EDITORIAL_MEDIA.expSeoulPalace,
      },
    ],
  },
  {
    code: 'KRK',
    city: 'Kraków',
    country: 'Poland',
    airportName: 'John Paul II International Airport Kraków–Balice',
    region: 'Europe',
    coordinatesLabel: '50.0647° N · 19.9450° E',
    lat: 50.0777,
    lng: 19.7848,
    timezone: 'Europe/Warsaw (UTC+1)',
    bestSeason: 'May – Jun & Sep – Oct',
    avgTemp: '12°C',
    editorialTagline: 'Gothic spires, Renaissance gilded domes, and Europe’s grandest medieval square.',
    summary:
      'Preserved through centuries without losing its intimate human scale, Kraków unfolds across limestone arcades in the Main Square, Wawel Hill above the Vistula, and subterranean salt cathedrals.',
    architecturalNote:
      'Medieval brick spires and Wawel Castle’s Italian Renaissance Sigismund Chapel create one of Central Europe’s purest architectural ensembles.',
    heroImage: EDITORIAL_MEDIA.krakow,
    secondaryImage: EDITORIAL_MEDIA.krakowEditorial,
    collections: ['architectural-capitals', 'culinary-icons'],
    landmarks: [
      { name: 'Rynek Główny & Sukiennice', district: 'Old Town', note: 'Fourteenth-century arcaded Cloth Hall anchored beneath St. Mary’s uneven Gothic towers.' },
      { name: 'Wawel Castle & Sigismund Chapel', district: 'Wawel Hill', note: 'Gilded Renaissance cupola and limestone cloisters overlooking the Vistula bend.' },
      { name: 'Kazimierz Historic Quarter', district: 'Kazimierz', note: 'Quiet brick courtyards, independent bookshops, and candlelit Polish tasting bistros.' },
    ],
    experiences: [
      {
        title: 'Wieliczka Subterranean Salt Cathedral',
        category: 'Architecture',
        duration: 'Half day',
        summary: 'Private descend to St. Kinga’s monumental chapel carved 100 meters deep inside solid rock salt.',
        image: EDITORIAL_MEDIA.expKrakowSaltmine,
      },
    ],
  },
  {
    code: 'SVO',
    city: 'Moscow',
    country: 'Russia',
    airportName: 'Sheremetyevo International Airport',
    region: 'Europe',
    coordinatesLabel: '55.7558° N · 37.6173° E',
    lat: 55.9726,
    lng: 37.4146,
    timezone: 'Europe/Moscow (UTC+3)',
    bestSeason: 'May – Sep',
    avgTemp: '9°C',
    editorialTagline: 'Polychrome onion domes, illuminated Kremlin embankments, and subterranean marble palaces.',
    summary:
      'Dramatic imperial scale meets quiet river boulevards — gilded Kremlin cathedrals reflected in dark Moskva waters, Bolshoi theatre evenings, and opulent marble metro halls below.',
    architecturalNote:
      'Sixteenth-century polychrome masonry along Red Square contrasts with Italianate Kremlin fortresses and monumental 1930s Art Deco underground stations.',
    heroImage: EDITORIAL_MEDIA.moscow,
    secondaryImage: EDITORIAL_MEDIA.moscowEditorial,
    collections: ['architectural-capitals'],
    landmarks: [
      { name: 'Saint Basil’s & Red Square', district: 'Kitay-Gorod', note: 'Nine vibrant ribbed domes glowing against twilight cobalt northern skies.' },
      { name: 'Grand Kremlin Palace Embankment', district: 'Tverskoy', note: 'White neoclassical colonnades and golden domes mirrored across the Moskva River.' },
      { name: 'GES-2 House of Culture', district: 'Bolotny Island', note: 'Former power station transformed by Renzo Piano into a luminous glass-vaulted arts hall.' },
    ],
    experiences: [
      {
        title: 'Subterranean Marble Metro Architecture Walk',
        category: 'Architecture',
        duration: '2 hours',
        summary: 'After-hours architectural tour of Komsomolskaya’s gilded vaults, mosaics, and bronze chandeliers.',
        image: EDITORIAL_MEDIA.expMoscowMetro,
      },
    ],
  },
];

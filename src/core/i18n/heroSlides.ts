import type { Locale } from './localeStore';

export interface HeroSlideEditorial {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  lead: string;
  tagline: string;
}

const HERO_SLIDES_EN: Record<string, HeroSlideEditorial> = {
  HND: {
    eyebrow: 'Tokyo · Twilight Horizon',
    titleLead: 'Beyond the',
    titleAccent: 'Destination',
    lead: 'Step into Tokyo Bay at dusk — hushed cedar sanctuaries, architectural precision, and Mount Fuji framed above the clouds before you ever descend.',
    tagline: 'Minimalist craft, cedar sanctuaries, and electric horizons meeting Tokyo Bay.',
  },
  CDG: {
    eyebrow: 'Paris · Limestone & Light',
    titleLead: 'Where Altitude Meets',
    titleAccent: 'Craft',
    lead: 'From Haussmann stone rooftops to amber twilight along the Seine — curated long-haul cabins tailored for unhurried arrivals into Europe’s living museum.',
    tagline: 'Golden Haussmann limestone, riverside galleries, and timeless culinary craft.',
  },
  DXB: {
    eyebrow: 'Dubai · Desert & Glass',
    titleLead: 'Sculpted for Long',
    titleAccent: 'Horizons',
    lead: 'Where calm coastal glass meets sculpted desert light. Inspect flagship A380 private suites in interactive 3D and connect effortlessly across five continents.',
    tagline: 'Sculpted desert dunes, contemporary towers, and effortless intercontinental links.',
  },
  SYD: {
    eyebrow: 'Sydney · Pacific Passage',
    titleLead: 'Cross Oceans in',
    titleAccent: 'Stillness',
    lead: 'Harbour sails glowing at dusk, Pacific surf below, and cabin ergonomics engineered to turn ultra-long-haul crossings into restorative space.',
    tagline: 'Sculptural harbour sails, sandstone coves, and crisp Pacific light.',
  },
  FCO: {
    eyebrow: 'Rome · Eternal Travertine',
    titleLead: 'Millennia in Golden',
    titleAccent: 'Light',
    lead: 'Warm travertine domes, hushed cloisters, and amber dusk over the Tiber — begin an Italian itinerary with quiet clarity from seat selection onward.',
    tagline: 'Warm travertine millennia, hushed cloisters, and amber twilight over the Tiber.',
  },
  LIS: {
    eyebrow: 'Lisbon · Atlantic Terraces',
    titleLead: 'Seven Hills, One Calm',
    titleAccent: 'Approach',
    lead: 'Terracotta rooftops descending toward the Tagus, Atlantic salt air, and sunlit viewpoints — discover coastal Europe with full onboard transparency.',
    tagline: 'Terracotta hills, Tagus river breezes, and sunlit Atlantic viewpoints.',
  },
  DOH: {
    eyebrow: 'Doha · Pearl of the Gulf',
    titleLead: 'Sculpted Limestone by the',
    titleAccent: 'Water',
    lead: 'Where I. M. Pei’s museum geometry meets calm turquoise waters and golden Arabian twilight — explore signature suites on routes across the Gulf.',
    tagline: 'White limestone geometry rising above tranquil Doha Bay at sunset.',
  },
  RUH: {
    eyebrow: 'Saudi Arabia · AlUla & Diriyah',
    titleLead: 'Ancient Canyons in',
    titleAccent: 'Amber',
    lead: 'Monumental desert monoliths, mirrored architectural pavilions, and restored clay palaces — step into timeless Arabian horizons.',
    tagline: 'Sun-baked sandstone valleys and hushed desert sanctuaries after dusk.',
  },
  AKL: {
    eyebrow: 'New Zealand · Fjords & Harbours',
    titleLead: 'Southern Alps to Open',
    titleAccent: 'Water',
    lead: 'Volcanic twin harbours in Auckland giving way to emerald glacial fjords and crisp alpine air across Aotearoa’s calmest retreats.',
    tagline: 'Emerald peaks, mirror-calm fjords, and crisp Southern Hemisphere light.',
  },
};

const HERO_SLIDES_PT: Record<string, HeroSlideEditorial> = {
  HND: {
    eyebrow: 'Tóquio · Horizonte no Crepúsculo',
    titleLead: 'Além do',
    titleAccent: 'Destino',
    lead: 'Chegue à Baía de Tóquio ao entardecer — santuários silenciosos de cedro, precisão arquitetônica e a silhueta do Monte Fuji acima das nuvens antes do pouso.',
    tagline: 'Ofício minimalista, santuários de cedro e horizontes luminosos sobre a Baía de Tóquio.',
  },
  CDG: {
    eyebrow: 'Paris · Calcário & Luz',
    titleLead: 'Onde a Altitude Encontra o',
    titleAccent: 'Ofício',
    lead: 'Dos telhados de calcário Haussmann ao crepúsculo âmbar sobre o Sena — cabines de longo curso pensadas para chegadas serenas à capital francesa.',
    tagline: 'Calcário dourado Haussmann, galerias à beira do Sena e alta gastronomia.',
  },
  DXB: {
    eyebrow: 'Dubai · Deserto & Vidro',
    titleLead: 'Esculpido para Longos',
    titleAccent: 'Horizontes',
    lead: 'Onde a arquitetura costeira encontra a luz dourada do deserto. Explore nossas suítes privativas do A380 em 3D e conecte cinco continentes sem esforço.',
    tagline: 'Dunas esculpidas, torres contemporâneas e conexões intercontinentais fluidas.',
  },
  SYD: {
    eyebrow: 'Sydney · Travessia do Pacífico',
    titleLead: 'Atravesse Oceanos em',
    titleAccent: 'Quietude',
    lead: 'Velas iluminadas na baía ao entardecer, a luz do Pacífico e cabines desenhadas para transformar voos de ultralongo curso em descanso real.',
    tagline: 'Velas esculturais na baía, enseadas de arenito e brisa límpida do Pacífico.',
  },
  FCO: {
    eyebrow: 'Roma · Travertino Eterno',
    titleLead: 'Milênios sob Luz',
    titleAccent: 'Dourada',
    lead: 'Cúpulas de travertino, claustros silenciosos e entardeceres âmbar sobre o Tibre — comece sua jornada italiana com calma desde a escolha do assento.',
    tagline: 'Milênios em travertino, claustros serenos e luz âmbar sobre o Rio Tibre.',
  },
  LIS: {
    eyebrow: 'Lisboa · Terraços do Atlântico',
    titleLead: 'Sete Colinas, Uma Chegada',
    titleAccent: 'Serena',
    lead: 'Telhados de terracota descendo rumo ao Tejo, brisa atlântica e miradouros dourados — descubra a Europa costeira com transparência total a bordo.',
    tagline: 'Colinas em terracota, brisa do Tejo e miradouros banhados pelo Atlântico.',
  },
  DOH: {
    eyebrow: 'Doha · Pérola do Golfo',
    titleLead: 'Calcário Esculpido à Beira',
    titleAccent: 'Mar',
    lead: 'Onde a geometria museológica de I. M. Pei encontra águas turquesa e entardeceres âmbar no Golfo Pérsico — embarque em suítes exclusivas rumo ao Catar.',
    tagline: 'Arquitetura branca em calcário e horizonte dourado sobre a Baía de Doha.',
  },
  RUH: {
    eyebrow: 'Arábia Saudita · AlUla & Diriyah',
    titleLead: 'Cânions Milenares em',
    titleAccent: 'Âmbar',
    lead: 'Monólitos esculpidos no deserto, pavilhões espelhados e palácios históricos em adobe — vivencie a serenidade monumental do coração árabe.',
    tagline: 'Vales de arenito avermelhado e santuários silenciosos sob luz de pôr do sol.',
  },
  AKL: {
    eyebrow: 'Nova Zelândia · Fiordes & Baías',
    titleLead: 'Dos Alpes do Sul às Águas',
    titleAccent: 'Espelhadas',
    lead: 'De baías vulcânicas em Auckland a fiordes esmeralda e vinícolas em cedro na Ilha Sul — uma travessia de longo curso em absoluta calma.',
    tagline: 'Picos esmeralda, fiordes glaciais e luz cristalina do Hemisfério Sul.',
  },
};

export function getHeroSlideCopy(code: string, locale: Locale): HeroSlideEditorial {
  const map = locale === 'pt' ? HERO_SLIDES_PT : HERO_SLIDES_EN;
  return map[code] ?? map.HND;
}

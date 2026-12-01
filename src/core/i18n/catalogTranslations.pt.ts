import type { DestinationGuide } from '@/core/catalog/destinations';
import type { BeyondStory, DestinationCollection } from '@/core/catalog/collections';
import type { AircraftProfile, CabinSpec } from '@/core/catalog/fleet';
import { EURASIA_DESTINATIONS_PT } from './destinationsEurasia.pt';
import { EXTENDED_DESTINATIONS_PT } from './destinationsExtended.pt';
import { PRIMARY_DESTINATIONS_PT } from './destinationsPrimary.pt';

export type DestinationPtPatch = Partial<
  Pick<
    DestinationGuide,
    'city' | 'country' | 'airportName' | 'bestSeason' | 'editorialTagline' | 'summary' | 'architecturalNote' | 'landmarks'
  > & {
    experiences: Array<{ title: string; category: string; duration: string; summary: string }>;
  }
>;

export const DESTINATIONS_PT: Record<string, DestinationPtPatch> = {
  ...PRIMARY_DESTINATIONS_PT,
  ...EXTENDED_DESTINATIONS_PT,
  ...EURASIA_DESTINATIONS_PT,
};

export const COLLECTIONS_PT: Record<string, Pick<DestinationCollection, 'eyebrow' | 'title' | 'description'>> = {
  'architectural-capitals': {
    eyebrow: 'Coleção 01',
    title: 'Capitais da Arquitetura',
    description: 'Cidades moldadas por museus icônicos, cantaria precisa e pavilhões contemporâneos.',
  },
  'desert-coastal-horizons': {
    eyebrow: 'Coleção 02',
    title: 'Horizontes Costeiros & Desertos',
    description: 'Falésias banhadas pelo sol, rotas marítimas calmas e santuários no deserto.',
  },
  'culinary-icons': {
    eyebrow: 'Coleção 03',
    title: 'Ícones Culturais & Gastronômicos',
    description: 'Balcões sazonais, mercados históricos e salas de jantar que justificam cruzar oceanos.',
  },
};

export const BEYOND_STORIES_PT: Record<string, Pick<BeyondStory, 'category' | 'title' | 'excerpt'>> = {
  'gastronomy-tokyo': {
    category: 'Gastronomia',
    title: 'Balcões Intimistas Logo Após o Pouso',
    excerpt: 'Transição suave do voo para a mesa com reservas curadas em cozinhas de oito lugares em Minami-Aoyama.',
  },
  'sanctuary-dubai': {
    category: 'Arquitetura & Estadia',
    title: 'Pátios em Calcário Além dos Arranha-Céus',
    excerpt: 'Espelhos d’água silenciosos e colunatas sombreadas pensadas para recuperar o ritmo entre longos trechos.',
  },
  'coast-losangeles': {
    category: 'Refúgio Costeiro',
    title: 'Luz de Fim de Tarde em Enseadas Reservadas',
    excerpt: 'Deixe o terminal para trás e chegue a falésias de areia clara antes do pôr do sol no Pacífico.',
  },
  'alpine-horizon': {
    category: 'Paisagens Naturais',
    title: 'Primeira Luz Sobre Cumes & Vales Alpinos',
    excerpt: 'Extensões em trem panorâmico ou carro privativo a partir de hubs europeus direto para os Alpes.',
  },
};

export const FLEET_PT: Record<string, Pick<AircraftProfile, 'summary' | 'signatureHighlight'>> = {
  'a380-prestige': {
    summary:
      'Flagship de dois decks para ultralongo curso unindo motores silenciosos a quatro ambientes distintos, culminando na suíte frontal The Residence.',
    signatureHighlight: 'Corte 3D interativo dos dois decks & suíte com chuveiro privativo',
  },
  'b777-sovereign': {
    summary:
      'Bimotor de longo alcance configurado para travessias transatlânticas e do Pacífico diretas, com suítes Business de alta privacidade.',
    signatureHighlight: 'Acesso direto ao corredor em toda a Executiva & vista panorâmica da asa',
  },
};

export const CABIN_SPECS_PT: Record<string, Partial<CabinSpec>> = {
  ECONOMY: {
    name: 'Econômica',
    tagline: 'Ergonomia cuidadosa e serviço sazonal bem resolvido.',
    pitch: '33 pol (84 cm)',
    width: '18,2 pol',
    recline: '118° concha ergonômica',
    aisleAccess: 'Configuração widebody 2-3-2',
    dining: 'Menu sazonal em dois tempos',
    loungeAccess: 'Upgrade opcional de acesso a lounge',
    baggage: '1 × 23 kg despachada + bordo',
  },
  PREMIUM_ECONOMY: {
    name: 'Econômica Premium',
    tagline: 'Mais espaço para pernas, encosto alado e embarque prioritário.',
    pitch: '40 pol (102 cm)',
    width: '19,5 pol',
    recline: '130° profunda + apoio de pernas',
    aisleAccess: 'Zona frontal silenciosa 2-2-2',
    dining: 'Menu bistrô servido em louça',
    loungeAccess: 'Check-in prioritário e fast track',
    baggage: '2 × 23 kg despachadas + bordo',
  },
  BUSINESS: {
    name: 'Suíte Executiva',
    tagline: 'Suítes lie-flat privativas em lã areia e carvalho escuro.',
    pitch: '78 pol cama plana',
    width: '22 pol',
    recline: '180° horizontal completa',
    aisleAccess: '100% acesso direto ao corredor (1-2-1)',
    dining: 'Menu degustação sob demanda',
    loungeAccess: 'Skybook Architectural Lounge',
    baggage: '2 × 32 kg despachadas + prioridade',
  },
  FIRST: {
    name: 'Primeira Classe · The Residence',
    tagline: 'Suíte fechada de três ambientes com cama de casal e ducha em travertino.',
    pitch: 'Suíte privativa de 3 ambientes',
    width: 'Cama de casal + poltrona lounge',
    recline: 'Cama plana dedicada',
    aisleAccess: 'Corredor frontal exclusivo',
    dining: 'Harmonização exclusiva de chef a bordo',
    loungeAccess: 'Suíte Terminal Privativa & Chauffeur',
    baggage: '3 × 32 kg despachadas + concierge',
  },
};

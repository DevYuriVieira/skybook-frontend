import type { DestinationPtPatch } from './catalogTranslations.pt';

export const PRIMARY_DESTINATIONS_PT: Record<string, DestinationPtPatch> = {
  HND: {
    city: 'Tóquio',
    country: 'Japão',
    airportName: 'Aeroporto Internacional de Tóquio Haneda',
    bestSeason: 'Out – Nov & Mar – Abr',
    editorialTagline: 'Arquitetura precisa, rituais serenos e horizontes luminosos ao entardecer.',
    summary:
      'De bares de audiófilos em madeira em Aoyama a museus em concreto sobre a Baía de Tóquio, a capital japonesa recompensa o olhar atento e a fluidez nos deslocamentos.',
    architecturalNote:
      'A geometria serena em concreto de Tadao Ando conversa com pátios de cedro em ryokans a minutos do horizonte noturno de Shibuya.',
    landmarks: [
      {
        name: 'Museu Nezu & Jardim',
        district: 'Minami-Aoyama',
        note: 'Cobertura em bambu de Kengo Kuma conduzindo a um jardim silencioso de musgo e pedras.',
      },
      {
        name: '21_21 Design Sight',
        district: 'Roppongi',
        note: 'Pavilhão de teto dobrado em aço dedicado ao design industrial contemporâneo.',
      },
      {
        name: 'Jardins Hamarikyu',
        district: 'Chuo',
        note: 'Espelhos d’água de maré emoldurados pelas torres de vidro da orla.',
      },
    ],
    experiences: [
      {
        title: 'Balcão Kaiseki Privado em Minami-Aoyama',
        category: 'Gastronomia',
        duration: '2h 30min',
        summary: 'Oito tempos sazonais servidos em cerâmica artesanal Bizen com harmonização de saquês.',
      },
      {
        title: 'Alvorada na Crista de Hakone',
        category: 'Paisagem',
        duration: 'Meio dia',
        summary: 'Subida privativa pelas encostas vulcânicas com névoa até termas em madeira de cedro.',
      },
    ],
  },
  CDG: {
    country: 'França',
    airportName: 'Aeroporto Paris-Charles de Gaulle',
    bestSeason: 'Mai – Jun & Set – Out',
    editorialTagline: 'Luz dourada no calcário do Sena, galerias reservadas e proporção atemporal.',
    summary:
      'Paris revela seu melhor ritmo cedo pela manhã — bulevares aquecidos em ouro claro, pátios privativos atrás de grandes portões e almoços sem pressa na Rive Gauche.',
    architecturalNote:
      'As fachadas em calcário creme de Haussmann dialogam com a Pirâmide de Vidro de I. M. Pei no Louvre e os salões em ferro e vidro da Belle Époque.',
    landmarks: [
      {
        name: 'Museu do Louvre & Cour Napoléon',
        district: '1º Arrondissement',
        note: 'Cantaria renascentista emoldurando a pirâmide de vidro iluminada ao crepúsculo.',
      },
      {
        name: 'Colunatas do Palais-Royal',
        district: '1º Arrondissement',
        note: 'Jardins silenciosos em cascalho cercados por arcadas em cantaria do século XVIII.',
      },
      {
        name: 'Ponte Alexandre III & Grand Palais',
        district: 'Sena',
        note: 'Perspectiva dourada sobre o rio unindo cantaria Beaux-Arts e abóbadas de vidro.',
      },
    ],
    experiences: [
      {
        title: 'Salão de Arquitetura Após o Fechamento',
        category: 'Arquitetura',
        duration: '2 horas',
        summary: 'Passeio guiado por curador sob naves abobadadas de vidro e marcos em calcário.',
      },
      {
        title: 'Degustação em Grande Salão Belle Époque',
        category: 'Culinária',
        duration: '2 horas',
        summary: 'Alta gastronomia francesa guiada pelo mercado sob arcos dourados e lustres históricos.',
      },
    ],
  },
  DXB: {
    country: 'Emirados Árabes Unidos',
    airportName: 'Aeroporto Internacional de Dubai',
    bestSeason: 'Nov – Mar',
    editorialTagline: 'Onde dunas esculturais encontram águas calmas e rotas intercontinentais.',
    summary:
      'Além dos arranha-céus espelhados existe um mundo de arquitetura silenciosa no deserto, pátios em calcário e manhãs serenas no Golfo Pérsico.',
    architecturalNote:
      'Torres de vento tradicionais e pavilhões em travertino desenhados em torno da sombra, do frescor da água e da luz do entardecer.',
    landmarks: [
      {
        name: 'Alserkal Avenue',
        district: 'Al Quoz',
        note: 'Galpões industriais de concreto transformados em galerias de arte e torrefações autorais.',
      },
      {
        name: 'Jameel Arts Centre',
        district: 'Jaddaf Waterfront',
        note: 'Galerias contemporâneas minimalistas abertas para jardins de esculturas no deserto.',
      },
      {
        name: 'Reserva Al Marmoom',
        district: 'Deserto',
        note: 'Dunas douradas preservadas e silenciosas a menos de quarenta minutos da costa.',
      },
    ],
    experiences: [
      {
        title: 'Retiro Matinal em Pátio Santuário',
        category: 'Hospitalidade',
        duration: 'Meio dia',
        summary: 'Acesso privativo a suíte em calcário, piscinas de imersão fria e botânica do deserto.',
      },
      {
        title: 'Lounge Privativo & Suíte Airside',
        category: 'Aviação',
        duration: 'Pré-voo',
        summary: 'Gastronomia em lounge de travertino com vista serena para a pista antes do embarque.',
      },
    ],
  },
  LHR: {
    city: 'Londres',
    country: 'Reino Unido',
    airportName: 'Aeroporto de Londres Heathrow',
    bestSeason: 'Mai – Set',
    editorialTagline: 'Névoa matinal no Tâmisa, pedra Portland e bairros de design contemporâneo.',
    summary:
      'Londres equilibra cantaria centenária e distritos culturais vivos às margens do Tâmisa, das galerias de South Bank às livrarias independentes de Marylebone.',
    architecturalNote:
      'Terraços georgianos em pedra Portland ancoram bairros onde a simetria clássica convive com pontes e museus em aço e vidro.',
    landmarks: [
      {
        name: 'Tate Modern Switch House',
        district: 'Bankside',
        note: 'Torre de tijolos perfurados com vista panorâmica para a cúpula de St. Paul sobre o rio.',
      },
      {
        name: 'Marylebone High Street',
        district: 'West End',
        note: 'Livrarias independentes, alfaiataria sob medida e cafés discretos de bairro.',
      },
      {
        name: 'Pavilhão Serpentine',
        district: 'Kensington Gardens',
        note: 'Comissão anual de arquitetura contemporânea erguida em meio ao parque histórico.',
      },
    ],
    experiences: [
      {
        title: 'Caminhada Matinal de Arquitetura no Tâmisa',
        category: 'Cultura',
        duration: '3 horas',
        summary: 'Roteiro guiado pela orla conectando pontes históricas a estúdios contemporâneos de design.',
      },
    ],
  },
  JFK: {
    city: 'Nova York',
    country: 'Estados Unidos',
    airportName: 'Aeroporto Internacional John F. Kennedy',
    bestSeason: 'Abr – Jun & Set – Nov',
    editorialTagline: 'Horizontes verticais em granito, crepúsculo portuário e energia criativa.',
    summary:
      'Cruze o East River enquanto o sol da tarde toca torres Art Déco e siga para jantares tranquilos no West Village e galerias monumentais no Chelsea.',
    architecturalNote:
      'Lofts em ferro fundido no SoHo e arranha-céus em calcário de Midtown formam um acervo vivo da arquitetura do século XX.',
    landmarks: [
      {
        name: 'Brooklyn Heights Promenade',
        district: 'Brooklyn',
        note: 'Calçadão panorâmico sobre o porto voltado diretamente para os arranha-céus de Lower Manhattan.',
      },
      {
        name: 'Dia Chelsea',
        district: 'West Chelsea',
        note: 'Galerias amplas com iluminação zenital dedicadas a instalações minimalistas monumentais.',
      },
      {
        name: 'The High Line Norte',
        district: 'Hudson Yards',
        note: 'Passarela ajardinada suspensa serpenteando entre torres contemporâneas de vidro.',
      },
    ],
    experiences: [
      {
        title: 'Balcão do Chef em Tribeca',
        category: 'Gastronomia',
        duration: '2h 30min',
        summary: 'Menu degustação destacando colheitas do Vale do Hudson e frutos do mar do Atlântico Norte.',
      },
    ],
  },
  LAX: {
    country: 'Estados Unidos',
    airportName: 'Aeroporto Internacional de Los Angeles',
    bestSeason: 'Ano todo (melhor Abr – Out)',
    editorialTagline: 'Luz do Pacífico, residências modernistas e ritmo costeiro descomplicado.',
    summary:
      'Los Angeles se desdobra entre cristas de cânions e enseadas abertas do Pacífico — definida pela luz dourada, pavilhões modernistas e vida ao ar livre.',
    architecturalNote:
      'As casas Case Study em vidro e concreto dissolvem a fronteira entre encosta, brisa marinha e conforto interno.',
    landmarks: [
      {
        name: 'The Getty Center',
        district: 'Brentwood',
        note: 'Pavilhões em travertino de Richard Meier debruçados sobre a costa do Pacífico.',
      },
      {
        name: 'Enseada de Point Dume',
        district: 'Malibu',
        note: 'Falésia costeira elevada descendo para faixa de areia clara e mar sereno.',
      },
      {
        name: 'Galerias da Abbot Kinney',
        district: 'Venice',
        note: 'Ateliês independentes de cerâmica, boutiques autorais e cozinha costeira.',
      },
    ],
    experiences: [
      {
        title: 'Tarde em Enseada Reservada de Malibu',
        category: 'Litoral',
        duration: 'Meio dia',
        summary: 'Trajeto privativo pela costa seguido de piquenique nas falésias de areia clara ao entardecer.',
      },
    ],
  },
  GRU: {
    city: 'São Paulo',
    country: 'Brasil',
    airportName: 'Aeroporto Internacional de São Paulo/Guarulhos',
    bestSeason: 'Abr – Set',
    editorialTagline: 'Modernismo brasileiro, copa atlântica e capital gastronômica da América do Sul.',
    summary:
      'O concreto aparente ganha leveza sob copas tropicais nos Jardins e no Ibirapuera, ancorado por uma das cenas culinárias mais inventivas do planeta.',
    architecturalNote:
      'As curvas de Oscar Niemeyer e o vão livre suspenso de Lina Bo Bardi no MASP definem uma identidade arquitetônica inconfundível.',
    landmarks: [
      {
        name: 'MASP — Avenida Paulista',
        district: 'Bela Vista',
        note: 'Icônico vão livre em vidro e concreto suspenso projetado por Lina Bo Bardi.',
      },
      {
        name: 'Marquise do Ibirapuera & OCA',
        district: 'Vila Mariana',
        note: 'Pavilhões modernistas esculturais conectados dentro de um amplo parque tropical.',
      },
      {
        name: 'Pinacoteca & Parque da Luz',
        district: 'Centro',
        note: 'Galerias em tijolo histórico restauradas com iluminação natural zenital.',
      },
    ],
    experiences: [
      {
        title: 'Degustação Brasileira Contemporânea nos Jardins',
        category: 'Gastronomia',
        duration: '2h 30min',
        summary: 'Ingredientes amazônicos e da costa atlântica reinterpretados em salão acolhedor de carvalho.',
      },
    ],
  },
};

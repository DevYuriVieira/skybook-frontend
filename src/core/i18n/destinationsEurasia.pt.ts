import type { DestinationPtPatch } from './catalogTranslations.pt';

export const EURASIA_DESTINATIONS_PT: Record<string, DestinationPtPatch> = {
  PVG: {
    city: 'Xangai',
    country: 'China',
    airportName: 'Aeroporto Internacional de Xangai Pudong',
    bestSeason: 'Abr – Mai & Set – Nov',
    editorialTagline: 'Horizontes futuristas no Huangpu, pedra Art Déco do Bund e canais históricos Ming.',
    summary:
      'De uma margem à outra do rio Huangpu, palácios Beaux-Arts em granito dos anos 1930 contemplam torres espiraladas em vidro — enquanto cidades aquáticas serenas repousam a menos de uma hora.',
    architecturalNote:
      'A silhueta torcida da Shanghai Tower de Gensler conversa com o calcário Art Déco do Bund e pavilhões de madeira centenários de Jiangnan.',
    landmarks: [
      {
        name: 'The Bund & Horizonte de Pudong',
        district: 'Orla do Huangpu',
        note: 'Fachadas neoclássicas restauradas voltadas diretamente para as torres iluminadas de Lujiazui.',
      },
      {
        name: 'Shanghai Tower & Jin Mao',
        district: 'Lujiazui',
        note: 'Cortina de vidro espiralada erguendo-se ao lado da geometria escalonada estilo pagoda.',
      },
      {
        name: 'West Bund Art Museum',
        district: 'Xuhui Riverside',
        note: 'Galerias em calcário assinadas por David Chipperfield às margens renovadas do rio.',
      },
    ],
    experiences: [
      {
        title: 'Pavilhões de Zhujiajiao & Navegação Privativa',
        category: 'Patrimônio',
        duration: 'Meio dia',
        summary: 'Deslize sob pontes em arco da dinastia Ming e terraços de chá iluminados por lanternas.',
      },
    ],
  },
  ICN: {
    city: 'Seul',
    country: 'Coreia do Sul',
    airportName: 'Aeroporto Internacional de Incheon',
    bestSeason: 'Abr – Jun & Set – Nov',
    editorialTagline: 'Pavilhões Joseon em madeira, telhados hanok curvos e cristas iluminadas no Rio Han.',
    summary:
      'Montanhas de granito cruzam a capital sul-coreana, emoldurando pátios reais da dinastia Joseon, galerias minimalistas em Samcheong-dong e balcões contemporâneos em Seul.',
    architecturalNote:
      'Pavilhões reais com beirais curvos em cerâmica escura convivem com museus em concreto aparente e torres envidraçadas no horizonte noturno.',
    landmarks: [
      {
        name: 'Vila Hanok de Bukchon',
        district: 'Jongno',
        note: 'Casas tradicionais Joseon em madeira restauradas com vista direta para o Monte Namsan.',
      },
      {
        name: 'Jardim Secreto de Changdeokgung',
        district: 'Waryong-dong',
        note: 'Mata real UNESCO envolvendo um espelho d’água com pavilhão de madeira sobre lago de lótus.',
      },
      {
        name: 'Museu de Arte Leeum',
        district: 'Hannam-dong',
        note: 'Volumes esculturais em terracota, concreto e vidro por Botta, Nouvel e Koolhaas.',
      },
    ],
    experiences: [
      {
        title: 'Jardim Secreto & Pavilhão Real de Changdeokgung',
        category: 'Patrimônio',
        duration: '2h 30min',
        summary: 'Caminhada matinal entre águas serenas e carpintaria palaciana com seis séculos de história.',
      },
    ],
  },
  KRK: {
    city: 'Cracóvia',
    country: 'Polônia',
    airportName: 'Aeroporto Internacional João Paulo II Cracóvia-Balice',
    bestSeason: 'Mai – Jun & Set – Out',
    editorialTagline: 'Torres góticas, cúpula renascentista dourada e a maior praça medieval da Europa.',
    summary:
      'Preservada em escala humana impecável, a Cracóvia revela arcadas em calcário na Praça Principal, a Colina de Wawel sobre o rio Vístula e catedrais subterrâneas esculpidas em sal.',
    architecturalNote:
      'Tijolos góticos e a Capela de Sigismundo no Castelo de Wawel formam um dos conjuntos arquitetônicos mais puros da Europa Central.',
    landmarks: [
      {
        name: 'Rynek Główny & Sukiennice',
        district: 'Cidade Antiga',
        note: 'Mercado de Tecidos renascentista do século XIV diante das torres assimétricas da Basílica.',
      },
      {
        name: 'Castelo de Wawel & Capela Dourada',
        district: 'Colina de Wawel',
        note: 'Cúpula renascentista folheada a ouro e claustros em calcário sobre a curva do Vístula.',
      },
      {
        name: 'Bairro Histórico de Kazimierz',
        district: 'Kazimierz',
        note: 'Pátios silenciosos em tijolo, livrarias independentes e bistrôs poloneses à luz de velas.',
      },
    ],
    experiences: [
      {
        title: 'Catedral Subterrânea de Sal em Wieliczka',
        category: 'Arquitetura',
        duration: 'Meio dia',
        summary: 'Descida privativa à monumental Capela de Santa Kinga esculpida a 100 metros no sal-gema.',
      },
    ],
  },
  SVO: {
    city: 'Moscou',
    country: 'Rússia',
    airportName: 'Aeroporto Internacional Sheremetyevo',
    bestSeason: 'Mai – Set',
    editorialTagline: 'Cúpulas policromáticas, o Kremlin iluminado no rio e palácios subterrâneos em mármore.',
    summary:
      'Escala imperial encontra avenidas tranquilas à beira-rio — catedrais douradas refletidas nas águas escuras do Moscova, noites no Bolshoi e estações monumentais em mármore.',
    architecturalNote:
      'A alvenaria ornamental do século XVI na Praça Vermelha contrasta com os palácios do Kremlin e o Art Déco monumental do metrô moscovita.',
    landmarks: [
      {
        name: 'Catedral de São Basílio & Praça Vermelha',
        district: 'Kitay-Gorod',
        note: 'Nove cúpulas esculturais vibrando sob o crepúsculo azul profundo ao norte.',
      },
      {
        name: 'Orla do Grande Palácio do Kremlin',
        district: 'Tverskoy',
        note: 'Colunatas neoclássicas brancas e cúpulas douradas espelhadas no rio Moscova.',
      },
      {
        name: 'Casa de Cultura GES-2',
        district: 'Ilha Bolotny',
        note: 'Antiga usina transformada por Renzo Piano em nave luminosa de aço branco e vidro.',
      },
    ],
    experiences: [
      {
        title: 'Roteiro Arquitetônico pelo Metrô de Mármore',
        category: 'Arquitetura',
        duration: '2 horas',
        summary: 'Visita reservada pelas abóbadas douradas, mosaicos e lustres monumentais de Komsomolskaya.',
      },
    ],
  },
};

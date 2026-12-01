import type { DestinationPtPatch } from './catalogTranslations.pt';

export const EXTENDED_DESTINATIONS_PT: Record<string, DestinationPtPatch> = {
  SIN: {
    city: 'Singapura',
    country: 'Singapura',
    airportName: 'Aeroporto de Singapura Changi',
    bestSeason: 'Fev – Abr & Jul – Set',
    editorialTagline: 'Arquitetura biofílica em vidro, serenidade equatorial e encruzilhada culinária.',
    summary:
      'Singapura transforma densidade urbana em oásis botânicos — terraços suspensos ajardinados, shophouses históricos Peranakan e desembarque impecável em Changi.',
    architecturalNote:
      'A geometria à beira-mar de Moshe Safdie e as torres vegetadas do estúdio WOHA criam um skyline tropical-modernista singular.',
    landmarks: [
      {
        name: 'Galeria Nacional de Singapura',
        district: 'Civic District',
        note: 'Monumentos neoclássicos interligados por uma cobertura arejada em filigrana de alumínio.',
      },
      {
        name: 'Bairro de Tiong Bahru',
        district: 'Bukit Merah',
        note: 'Conjuntos Streamline Moderne dos anos 1930 hoje repletos de livrarias e padarias artesanais.',
      },
      {
        name: 'Terraço de Marina Barrage',
        district: 'Marina Bay',
        note: 'Teto-jardim elevado contemplando o horizonte iluminado da baía ao anoitecer.',
      },
    ],
    experiences: [
      {
        title: 'Roteiro de Patrimônio Botânico & Modernismo',
        category: 'Arquitetura',
        duration: '2h 30min',
        summary: 'Tour privado explorando edifícios tropicais de resfriamento passivo e restauros históricos.',
      },
      {
        title: 'Mesa Degustação Peranakan & Contemporânea',
        category: 'Gastronomia',
        duration: '2 horas',
        summary: 'Experiência conduzida pelo chef com especiarias dos Estreitos em apresentação contemporânea.',
      },
    ],
  },
  FCO: {
    city: 'Roma',
    country: 'Itália',
    airportName: 'Aeroporto Leonardo da Vinci–Fiumicino',
    bestSeason: 'Abr – Jun & Set – Out',
    editorialTagline: 'Milênios em travertino, claustros silenciosos e entardecer âmbar sobre o Tibre.',
    summary:
      'Roma recompensa quem deixa as vias principais rumo a praças silenciosas de pedra, acervos privativos em palazzos e trattorias romanas sem pressa.',
    architecturalNote:
      'Dos arcos romanos em travertino às galerias fluidas em concreto do MAXXI de Zaha Hadid, três milênios de cantaria dialogam sem esforço.',
    landmarks: [
      {
        name: 'Museu Nacional MAXXI',
        district: 'Flaminio',
        note: 'Galerias em balanço de concreto aparente esculpidas para receber luz natural zenital.',
      },
      {
        name: 'Jardim das Laranjeiras (Aventino)',
        district: 'Ripa',
        note: 'Terraço sereno no alto da colina emoldurando a cúpula de São Pedro na hora dourada.',
      },
      {
        name: 'Pátio do Palazzo Spada',
        district: 'Regola',
        note: 'Célebre colunata em travertino com perspectiva forçada assinada por Borromini.',
      },
    ],
    experiences: [
      {
        title: 'Acesso Reservado a Claustro & Arte Renascentista',
        category: 'Cultura',
        duration: '2 horas',
        summary: 'Visita matinal exclusiva em cantaria renascentista seguida de espresso em jardim privativo.',
      },
      {
        title: 'Jantar Sazonal em Adega Romana',
        category: 'Gastronomia',
        duration: '2h 30min',
        summary: 'Azeites do Lácio, massas artesanais e vinhos vulcânicos em adega íntima de pedra.',
      },
    ],
  },
  ZRH: {
    city: 'Zurique',
    country: 'Suíça',
    airportName: 'Aeroporto de Zurique',
    bestSeason: 'Jun – Set & Dez – Fev',
    editorialTagline: 'Águas cristalinas, precisão suíça e picos alpinos a menos de uma hora.',
    summary:
      'Zurique combina quietude à beira do lago com museus minimalistas, relojoaria autoral e acesso ferroviário direto a vales alpinos nevados.',
    architecturalNote:
      'A extensão em calcário Jura da Kunsthaus por David Chipperfield dialoga em harmonia com as casas medievais ao longo do rio Limmat.',
    landmarks: [
      {
        name: 'Ala Chipperfield da Kunsthaus',
        district: 'Heimplatz',
        note: 'Átrio monumental em calcário banhado por serena luz natural vinda do norte.',
      },
      {
        name: 'Pavilhão Le Corbusier',
        district: 'Seefeld',
        note: 'Icônico pavilhão à beira do lago em aço, vidro e painéis esmaltados.',
      },
      {
        name: 'Terraço de Lindenhof',
        district: 'Cidade Antiga',
        note: 'Praça elevada sombreada por tílias com vista panorâmica sobre o rio Limmat.',
      },
    ],
    experiences: [
      {
        title: 'Excursão Panorâmica aos Cumes Alpinos',
        category: 'Paisagem',
        duration: 'Meio dia',
        summary: 'Subida ferroviária panorâmica em primeira classe por geleiras iluminadas e refúgios alpinos.',
      },
    ],
  },
  SYD: {
    country: 'Austrália',
    airportName: 'Aeroporto de Sydney Kingsford Smith',
    bestSeason: 'Out – Abr',
    editorialTagline: 'Baía escultural, enseadas de arenito e luz vibrante do Hemisfério Sul.',
    summary:
      'Sydney nasce da água e do arenito — travessias matinais de balsa diante das velas da Ópera, piscinas oceânicas esculpidas na rocha e mesas costeiras ensolaradas.',
    architecturalNote:
      'As abóbadas pré-moldadas em cerâmica de Jørn Utzon ancoram uma baía cercada por promontórios de eucaliptos e residências contemporâneas em madeira.',
    landmarks: [
      {
        name: 'Esplanada da Sydney Opera House',
        district: 'Bennelong Point',
        note: 'Conchas revestidas em cerâmica refletindo a luz marítima cambiante pela baía.',
      },
      {
        name: 'Art Gallery Sydney Modern',
        district: 'The Domain',
        note: 'Pavilhões escalonados em calcário e vidro do estúdio SANAA descendo rumo a Woolloomooloo.',
      },
      {
        name: 'Trilha de Arenito Bondi a Bronte',
        district: 'Praias do Leste',
        note: 'Caminho esculpido nos penhascos costeiros interligando enseadas dramáticas de surfe.',
      },
    ],
    experiences: [
      {
        title: 'Travessia Privada pela Baía ao Crepúsculo',
        category: 'Litoral',
        duration: '2h 30min',
        summary: 'Passeio silencioso em lancha de madeira por enseadas de arenito ao anoitecer em Bennelong Point.',
      },
    ],
  },
  LIS: {
    city: 'Lisboa',
    country: 'Portugal',
    airportName: 'Aeroporto Humberto Delgado',
    bestSeason: 'Abr – Jun & Set – Out',
    editorialTagline: 'Claridade atlântica, azulejos artesanais e falésias descendo ao oceano.',
    summary:
      'Lisboa pulsa em cadência atlântica tranquila — miradouros em luz de terracota, museus contemporâneos às margens do Tejo e enseadas douradas logo ao sul.',
    architecturalNote:
      'O pavilhão ondulado em azulejos brancos do MAAT de Amanda Levete espelha as marés do Tejo lado a lado com fachadas pombalinas em cantaria.',
    landmarks: [
      {
        name: 'Pavilhão Ribeirinho do MAAT',
        district: 'Belém',
        note: 'Azulejos brancos tridimensionais desenhando uma onda contemporânea ao longo do Tejo.',
      },
      {
        name: 'Miradouro de Santa Luzia',
        district: 'Alfama',
        note: 'Pérgola tomada por buganvílias contemplando os telhados de terracota e os barcos no estuário.',
      },
      {
        name: 'Jardim & Centro Moderno Gulbenkian',
        district: 'Avenidas Novas',
        note: 'Galerias modernistas em granito integradas a serenos espelhos d’água sob copas sombreadas.',
      },
    ],
    experiences: [
      {
        title: 'Refúgio Costeiro nas Falésias do Sul',
        category: 'Litoral',
        duration: 'Dia inteiro',
        summary: 'Trajeto privativo rumo às falésias douradas esculpidas pelo Atlântico e enseadas de areia clara.',
      },
    ],
  },
  DOH: {
    city: 'Doha',
    country: 'Catar',
    airportName: 'Aeroporto Internacional de Hamad',
    bestSeason: 'Nov – Mar',
    editorialTagline: 'Museus esculturais em calcário, horizontes tranquilos do Golfo e ofício árabe.',
    summary:
      'Doha combina arquitetura de nível museológico pela Corniche com horizontes serenos entre deserto e mar, travessias de dhow e santuário de trânsito incomparável.',
    architecturalNote:
      'O Museu de Arte Islâmica de I. M. Pei e a rosa-do-deserto de Jean Nouvel moldam uma orla esculpida para a luz do entardecer.',
    landmarks: [
      {
        name: 'Museu de Arte Islâmica',
        district: 'Corniche',
        note: 'Geometria monumental em calcário claro erguendo-se sobre sua própria península azul-turquesa.',
      },
      {
        name: 'Museu Nacional do Catar',
        district: 'Al Salata',
        note: 'Discos entrelaçados em tom de areia inspirados nos cristais naturais da rosa-do-deserto.',
      },
      {
        name: 'Msheireb Downtown',
        district: 'Centro Histórico',
        note: 'Pátios sombreados em calcário unindo herança catari e resfriamento passivo contemporâneo.',
      },
    ],
    experiences: [
      {
        title: 'Dhow ao Pôr do Sol & Arquitetura da Corniche',
        category: 'Arquitetura',
        duration: '2h 30min',
        summary: 'Navegue diante da fachada em calcário de I. M. Pei enquanto West Bay reflete o crepúsculo árabe.',
      },
    ],
  },
  RUH: {
    city: 'Riad & AlUla',
    country: 'Arábia Saudita',
    bestSeason: 'Out – Mar',
    editorialTagline: 'Cânions monumentais de arenito, pavilhões espelhados e herança histórica Najdi.',
    summary:
      'Das vielas palaciais restauradas de Diriyah em Riad aos cânions dourados de AlUla, a Arábia Saudita revela quietude arquitetônica e acolhimento caloroso.',
    architecturalNote:
      'A geometria em adobe Najdi dialoga com pavilhões espelhados no deserto como o Maraya, que se dissolve perfeitamente nos paredões âmbar.',
    landmarks: [
      {
        name: 'Distrito At-Turaif, Diriyah',
        district: 'Riad',
        note: 'Cidadela UNESCO em taipa e adobe ganhando tons quentes de terracota no fim da tarde.',
      },
      {
        name: 'Maraya & Vale de Ashar',
        district: 'AlUla',
        note: 'Pavilhão de concertos espelhado refletindo paredões monumentais de arenito do deserto.',
      },
      {
        name: 'Tumbas Nabateias de Hegra',
        district: 'AlUla',
        note: 'Fachadas esculpidas diretamente na rocha preservadas em absoluto silêncio desértico.',
      },
    ],
    experiences: [
      {
        title: 'Roteiro Privado pelos Cânions ao Entardecer',
        category: 'Paisagem',
        duration: 'Meio dia',
        summary: 'Exploração guiada por falésias esculpidas seguida de jantar no deserto à luz de lanternas.',
      },
    ],
  },
  AKL: {
    city: 'Auckland & Fiordes',
    country: 'Nova Zelândia',
    bestSeason: 'Nov – Abr',
    editorialTagline: 'Fiordes esmeralda, baías vulcânicas e luz cristalina do Pacífico Sul.',
    summary:
      'Desembarque no arquipélago entre dois mares em Auckland e siga para fiordes glaciais no sul, vinícolas em pedra e navegação costeira sem pressa.',
    architecturalNote:
      'Os refúgios contemporâneos da Nova Zelândia em cedro, basalto e vidro pousam com leveza em cenários alpinos e marítimos dramáticos.',
    landmarks: [
      {
        name: 'Vinícolas da Ilha Waiheke',
        district: 'Golfo de Hauraki',
        note: 'Adegas em pedra nas encostas voltadas para enseadas protegidas em azul cobalto.',
      },
      {
        name: 'Milford Sound & Fiordland',
        district: 'Ilha Sul',
        note: 'Picos verticais de granito mergulhando diretamente em águas glaciais espelhadas.',
      },
      {
        name: 'Auckland Art Gallery Toi o Tāmaki',
        district: 'Centro',
        note: 'Cobertura escultural em madeira kauri pairando sobre a cantaria histórica original.',
      },
    ],
    experiences: [
      {
        title: 'Sobrevoo pelos Fiordes Glaciais & Cristas Alpinas',
        category: 'Paisagem',
        duration: 'Meio dia',
        summary: 'Travessia cênica sobre picos nevados e fiordes esmeralda com almoço reservado em lodge.',
      },
    ],
  },
  OOL: {
    city: 'Gold Coast',
    country: 'Austrália',
    airportName: 'Aeroporto de Gold Coast',
    bestSeason: 'Abr – Nov',
    editorialTagline: 'Ondas infinitas do Pacífico, promontórios subtropicais e modernismo costeiro.',
    summary:
      'Cinquenta e sete quilômetros de areia champagne encontram florestas tropicais no interior — uma combinação serena de mar, cultura de surfe e mesas ao ar livre.',
    architecturalNote:
      'Pavilhões arejados em concreto claro, madeira nativa e travertino emolduram linhas contínuas das ondas do Pacífico.',
    landmarks: [
      {
        name: 'Parque Nacional Burleigh Heads',
        district: 'Burleigh',
        note: 'Trilha em promontório basáltico serpenteando acima de ondas turquesas perfeitas.',
      },
      {
        name: 'HOTA — Home of the Arts',
        district: 'Bundall',
        note: 'Galeria contemporânea de linhas geométricas às margens de uma lagoa costeira serena.',
      },
      {
        name: 'Currumbin & Snapper Rocks',
        district: 'Litoral Sul',
        note: 'Praias douradas ao amanhecer ladeadas por cafés tranquilos à beira-mar.',
      },
    ],
    experiences: [
      {
        title: 'Nascer do Sol no Promontório & Mesa Costeira',
        category: 'Litoral',
        duration: 'Meio dia',
        summary: 'Caminhada matinal por Burleigh Heads seguida de frutos do mar de Queensland frente ao mar.',
      },
    ],
  },
};

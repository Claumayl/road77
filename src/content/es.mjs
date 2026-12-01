// Spanish text. Lines marked TO CONFIRM state facts that were filled in when the site
// was redesigned and still need to be checked by Road77 (the same lines are marked in
// ro.mjs and en.mjs).
export default {
  code: 'es',
  locale: 'es_ES',
  langName: 'Español',

  meta: {
    title: 'Road77 · Transporte exprés Reino Unido ⇄ España y por toda Europa, con plataforma elevadora y ADR',
    description:
      'Road77: transporte exprés internacional de mercancías para empresas, con vehículos de 2,5 t y 3,5 t equipados con plataforma elevadora. Transporte ADR, ruta directa Reino Unido ⇄ España, almacenes en Luton, Burgos y Brașov, rutas en 15 países europeos.',
  },

  brandLine: ['Transport Express', 'Internacional'],
  skip: 'Saltar al contenido',
  menu: 'Menú',
  language: 'Idioma',

  nav: {
    capabilities: 'Plataforma · ADR',
    route: 'UK ⇄ ES',
    services: 'Servicios',
    coverage: 'Almacenes',
    about: 'Nosotros',
    contact: 'Contacto',
    quote: 'Pedir presupuesto',
  },

  hero: {
    eyebrow: 'Transporte exprés · UK ⇄ España y toda Europa',
    title: 'Transporte exprés con <em>plataforma elevadora</em> y <em>ADR</em> por toda Europa.',
    lead: 'Vehículos de 2,5 t y 3,5 t con plataforma elevadora hidráulica, preparados para mercancías peligrosas. Nuestra ruta principal une el Reino Unido y España a través de nuestros almacenes de Luton y Burgos, y Brașov cubre el este de Europa.',
    points: [
      'Plataforma elevadora en cada vehículo', // TO CONFIRM
      'Conductores con carné ADR',
      'Puerta a puerta, sin transbordos',
      'Contacto directo con el conductor',
    ],
    primary: 'Pedir presupuesto',
    secondary: 'Llámanos',
    mapAlt:
      'Mapa de Europa con la red de Road77. Destaca la ruta principal Luton – Dover – Calais – París – Burdeos – Burgos – Madrid, junto con las conexiones con el Reino Unido, Escandinavia, Alemania, Italia, Rumanía y Grecia. Delante, dos vehículos de Road77 con plataforma elevadora y placas ADR.',
    routeTag: 'Ruta principal',
    routeLabel: 'UK ⇄ España',
    crossing: 'Dover – Calais',
  },

  // Map labels. Country codes and sea ids match src/network.mjs.
  map: {
    countries: {
      IE: 'Irlanda', GB: 'Reino Unido', FR: 'Francia', ES: 'España', PT: 'Portugal', DE: 'Alemania',
      PL: 'Polonia', IT: 'Italia', RO: 'Rumanía', BG: 'Bulgaria', GR: 'Grecia', NO: 'Noruega',
      SE: 'Suecia', UA: 'Ucrania', TR: 'Turquía',
    },
    seas: {
      atlantic: 'Océano Atlántico', med: 'Mar Mediterráneo', baltic: 'Mar Báltico', black: 'Mar Negro',
    },
  },

  // City names, keyed by the ids in src/network.mjs.
  cityNames: {
    aberdeen: 'Aberdeen', glasgow: 'Glasgow', liverpool: 'Liverpool', cardiff: 'Cardiff', luton: 'Luton', dublin: 'Dublín',
    oslo: 'Oslo', stockholm: 'Estocolmo', gothenburg: 'Gotemburgo', copenhagen: 'Copenhague',
    rotterdam: 'Róterdam', ghent: 'Gante', hamburg: 'Hamburgo', wuppertal: 'Wuppertal', karlsruhe: 'Karlsruhe', nuremberg: 'Núremberg',
    paris: 'París', lyon: 'Lyon', marseille: 'Marsella',
    burgos: 'Burgos', madrid: 'Madrid', porto: 'Oporto', lisbon: 'Lisboa',
    turin: 'Turín', milan: 'Milán', bologna: 'Bolonia',
    brasov: 'Brașov', bucharest: 'Bucarest', sofia: 'Sofía', athens: 'Atenas', lefkada: 'Léucade', zakynthos: 'Zante', crete: 'Creta',
    bordeaux: 'Burdeos', // a stop on the main route, not a listed city
  },
  regionNames: {
    ukie: 'Reino Unido e Irlanda', nordic: 'Escandinavia', benelux: 'Benelux y Alemania', france: 'Francia',
    iberia: 'España y Portugal', italy: 'Italia', east: 'Rumanía, Bulgaria y Grecia',
  },

  // The tail lift drawing in the "Plataforma · ADR" section, and the call-outs on the trucks.
  lift: {
    alt: 'Una plataforma elevadora sube desde el suelo un palé con bidones ADR y lo carga en un vehículo de Road77',
    lift: 'PLATAFORMA ELEVADORA',
    adr: 'ADR',
    caption: 'Bidones ADR elevados desde el suelo directamente al vehículo, sin muelle de carga y sin carretilla.',
  },

  // `count` values are worked out from src/network.mjs when the site is built.
  stats: [
    { value: '2013', label: 'el año en que salimos a la carretera' },
    { value: '13', label: 'años de transporte internacional' },
    { count: 'cities', label: 'ciudades con bases y rutas' },
    { count: 'countries', label: 'países europeos cubiertos' },
  ],

  capabilities: {
    kicker: 'Equipamiento',
    title: 'Plataforma elevadora y transporte ADR',
    lead: 'Dos cosas que marcan la diferencia en un viaje exprés: cargamos en cualquier sitio, sin muelle, y transportamos mercancías peligrosas en condiciones ADR.',
    items: [
      {
        icon: 'lift',
        visual: 'lift',
        title: 'Plataforma elevadora',
        text: 'Todos los vehículos llevan plataforma elevadora hidráulica trasera. La mercancía sube desde el suelo directamente al vehículo, esté donde esté el punto de carga: una obra, una tienda, una granja o una calle estrecha.',
        points: [
          'Carga y descarga directamente desde el suelo',
          'Sin muelle de carga ni carretilla en destino',
          'Palés, bidones, maquinaria y carga pesada',
        ],
      },
      {
        icon: 'adr',
        visual: 'adr',
        title: 'Transporte ADR',
        text: 'Transportamos mercancías peligrosas embaladas con la misma rapidez que cualquier otro viaje exprés, con las placas, el equipamiento y la documentación que exige el ADR.',
        points: [
          'Conductores con carné ADR',
          'Vehículos equipados y señalizados según ADR',
          'Bidones, garrafas, GRG y mercancía paletizada',
        ],
      },
    ],
  },

  route: {
    kicker: 'Ruta principal',
    title: 'Reino Unido ⇄ España, puerta a puerta',
    lead: 'Nuestra ruta con más movimiento: desde nuestro almacén cerca de Londres, en Luton, hasta nuestro almacén de Burgos, por carretera a través de Francia, y después a cualquier punto de España y Portugal. La hacemos en los dos sentidos.',
    stops: [
      { name: 'Luton', note: 'Almacén en el Reino Unido · recogida en toda Gran Bretaña' },
      { name: 'Dover – Calais', note: 'Cruce del Canal de la Mancha' },
      { name: 'París', note: 'Por Francia, por autopista' },
      { name: 'Burdeos', note: 'Hacia la frontera española' },
      { name: 'Burgos', note: 'Almacén en España · el centro de la ruta' },
      { name: 'Madrid · Lisboa', note: 'Entrega en España y Portugal' },
    ],
    facts: [
      { value: '2–3 días', label: 'tránsito habitual, puerta a puerta' }, // TO CONFIRM
      { value: 'Cada semana', label: 'salidas en los dos sentidos' }, // TO CONFIRM
      { value: 'Aduanas', label: 'trabajamos con tu agente de aduanas en los trámites de exportación e importación tras el Brexit' }, // TO CONFIRM
    ],
    cta: 'Presupuesto Reino Unido ⇄ España',
  },

  fleet: {
    kicker: 'Flota',
    title: 'Dos tamaños, el mismo equipamiento',
    lead: 'Elegimos el vehículo según la mercancía: 3,5 t para volumen y palés, 2,5 t para envíos más pequeños y rápidos. Los dos llevan plataforma elevadora y están equipados para ADR.',
    hint: 'Pasa el ratón por un vehículo para bajar su plataforma.',
    items: [
      {
        kind: '35',
        name: 'Camión caja 3,5 t',
        tag: 'Plataforma · ADR',
        // TO CONFIRM: all figures
        specs: [
          ['Carga útil', 'hasta unos 1.000 kg'],
          ['Caja', 'unos 4,2 × 2,1 × 2,2 m'],
          ['Europalés', 'hasta 8'],
          ['Plataforma', 'hasta 500 kg'],
        ],
      },
      {
        kind: '25',
        name: 'Furgón caja 2,5 t',
        tag: 'Plataforma · ADR',
        // TO CONFIRM: all figures
        specs: [
          ['Carga útil', 'hasta unos 700 kg'],
          ['Caja', 'unos 3,2 × 1,8 × 1,9 m'],
          ['Europalés', 'hasta 4'],
          ['Plataforma', 'hasta 500 kg'],
        ],
      },
    ],
    note: 'Cifras orientativas; confirmamos la capacidad exacta con el presupuesto.',
  },

  services: {
    kicker: 'Servicios',
    title: 'Qué transportamos y cómo',
    lead: 'Viajes exprés para empresas, con vehículos de 2,5 t y 3,5 t: lo bastante grandes para tu mercancía y lo bastante rápidos para llegar a tiempo.',
    items: [
      {
        icon: 'van',
        title: 'Transporte exprés dedicado',
        text: 'Un vehículo solo para tu mercancía. Cargamos, salimos directos al destino y entregamos sin paradas innecesarias ni transbordos.',
      },
      {
        icon: 'boxes',
        title: 'Grupaje y palés',
        text: '¿Solo tienes unos pocos palés? Los llevamos en una ruta ya planificada, a un precio justo para tu volumen.',
      },
      {
        icon: 'route',
        title: 'Rutas regulares para empresas',
        text: 'Rutas fijas, semanales o a demanda, para fabricantes, distribuidores y transitarios que necesitan un socio constante.',
      },
      {
        icon: 'clock',
        title: 'Entregas urgentes',
        text: 'Piezas, maquinaria, mercancía que detiene la producción si se retrasa. Salimos lo antes posible y mantienes contacto directo con el conductor.',
      },
    ],
  },

  story: {
    kicker: 'Sobre nosotros',
    title: 'Nuestra historia',
    paragraphs: [
      'Todo empezó en 2013, por una necesidad: la de sobrevivir. Lo habíamos perdido todo por un error, pero aprendimos mucho y eso nos hizo más fuertes.',
      'La historia de Road77 empieza con un Iveco que tuvimos que reparar antes de ponerlo en carretera. No teníamos dinero para uno nuevo, pero fue justo lo que hacía falta.',
      'En 13 años de transporte hemos aprendido que la suerte no existe: Dios pone en tu camino a las personas adecuadas, y tú solo tienes que no rendirte en los momentos difíciles. En los días duros, el sacrificio va de la mano de la lealtad hacia quienes estuvieron a tu lado.',
      'La perfección no existe, pero siempre se puede mejorar. No decimos que somos los mejores; decimos que trabajamos en ello cada día. Hemos crecido despacio y con paso firme, y hoy no somos solo un equipo, sino una familia.',
    ],
    quote: 'No somos un equipo, sino una familia.',
    signature: 'El fundador de Road77',
    imageAlt: 'El escudo de Road77 International sobre un mapa de carreteras amarillo, con huellas de neumático',
  },

  coverage: {
    kicker: 'Almacenes y cobertura',
    title: 'Almacenes y bases en Europa',
    lead: 'Los almacenes de Luton, Burgos y Brașov son los puntos de apoyo de la red: allí se recoge la mercancía, se agrupa y sigue su ruta. Desde ellos y desde las demás bases cubrimos las ciudades de abajo.',
    depotTag: 'Almacén',
    // `id` and `near` are city ids from src/network.mjs.
    depots: [
      { id: 'luton', country: 'Reino Unido', near: ['glasgow', 'liverpool', 'cardiff', 'dublin'] },
      { id: 'burgos', country: 'España', near: ['madrid', 'porto', 'lisbon'] },
      { id: 'brasov', country: 'Rumanía', near: ['bucharest', 'sofia', 'athens'] },
    ],
    citiesTitle: 'Ciudades con bases y rutas frecuentes',
    stripLabel: 'Almacenes y bases',
    other: { title: '¿Otro destino?', text: 'Si tu ciudad no está en la lista, pregúntanos: casi siempre llegamos también allí.', cta: 'Pregúntanos' },
  },

  steps: {
    kicker: 'Cómo trabajamos',
    title: 'Tres pasos hasta la entrega',
    items: [
      {
        title: 'Nos cuentas qué hay que llevar',
        text: 'Qué mercancía, desde dónde, hasta dónde y para cuándo. Dinos también si es mercancía ADR o si hace falta plataforma elevadora.',
      },
      {
        title: 'Recibes el precio y la fecha',
        text: 'Te respondemos lo antes posible, con un precio claro y el día en que podemos cargar.',
      },
      {
        title: 'Recogemos y entregamos',
        text: 'El vehículo va a tu puerta, la mercancía sale directa a su destino y te avisamos en cuanto se entrega.',
      },
    ],
  },

  faq: {
    kicker: 'Preguntas',
    title: 'Lo que nos preguntan los clientes',
    items: [
      {
        q: '¿Qué mercancías ADR transportáis?',
        // TO CONFIRM: classes excluded
        a: 'Mercancías peligrosas embaladas: bidones, garrafas, GRG y palés, dentro de los límites permitidos para vehículos ligeros. Envíanos el número ONU y la clase ADR con la solicitud y te lo confirmamos enseguida. No transportamos explosivos (clase 1) ni material radiactivo (clase 7).',
      },
      {
        q: '¿Necesito muelle de carga o carretilla?',
        a: 'No. Nuestros vehículos llevan plataforma elevadora hidráulica, así que la mercancía sube y baja directamente desde el suelo, incluso en direcciones sin muelle de carga.',
      },
      {
        q: '¿Cuánto tarda un envío Reino Unido – España?',
        // TO CONFIRM: transit time
        a: 'Normalmente 2–3 días puerta a puerta, según la dirección de recogida, el cruce Dover – Calais y los trámites de aduana. Para mercancía urgente salimos lo antes posible.',
      },
      {
        q: '¿Vais a ciudades que no están en la lista?',
        a: 'Casi siempre, sí. La lista muestra las ciudades donde tenemos bases y rutas frecuentes; envíanos la dirección exacta y te decimos cómo podemos cubrirla.',
      },
      {
        q: '¿Cómo se calcula el precio?',
        a: 'Según la distancia, el peso y el volumen, la urgencia del envío y los requisitos especiales, como ADR o plataforma elevadora. Recibes un precio claro, sin costes ocultos.',
      },
      {
        q: '¿Os ocupáis de los trámites de aduana tras el Brexit?',
        // TO CONFIRM
        a: 'Los envíos entre el Reino Unido y la UE necesitan declaraciones de exportación e importación. Trabajamos con tu agente de aduanas, o te ponemos en contacto con uno, para que la mercancía cruce la frontera sin retrasos.',
      },
    ],
  },

  contact: {
    kicker: 'Contacto',
    title: 'Pide presupuesto',
    lead: 'Cuéntanos algunos detalles del transporte y te respondemos con un precio. Para urgencias, lo más rápido es llamarnos.',
    phone: 'Teléfono',
    email: 'Correo',
    whatsapp: 'WhatsApp',
    whatsappCta: 'Escríbenos por WhatsApp',
    whatsappText: '¡Hola! Me gustaría un presupuesto de transporte.',
    form: {
      name: 'Persona de contacto',
      company: 'Empresa',
      phone: 'Teléfono',
      email: 'Correo electrónico',
      from: 'Recogida en',
      to: 'Entrega en',
      placePh: 'Ciudad, país',
      date: 'Fecha deseada',
      needs: 'Requisitos especiales',
      adr: 'Mercancía ADR',
      lift: 'Se necesita plataforma elevadora',
      details: 'Detalles de la mercancía',
      detailsPh: 'Tipo de mercancía, número de palés, peso, dimensiones, clase ADR si procede…',
      optional: 'opcional',
      submit: 'Enviar solicitud',
      sending: 'Enviando…',
      privacy: 'Usamos tus datos únicamente para responder a esta solicitud.',
      success: '¡Gracias! Hemos recibido tu solicitud y te responderemos lo antes posible.',
      fallback:
        'No hemos podido enviar la solicitud desde la web, así que hemos abierto tu aplicación de correo con el mensaje ya escrito. Pulsa «Enviar» allí o llámanos.',
      error: 'No se ha podido enviar la solicitud. Llámanos o escríbenos por correo.',
      mailSubject: 'Solicitud de presupuesto de transporte',
    },
  },

  footer: {
    tagline: 'Transporte exprés internacional de mercancías, con plataforma elevadora y ADR. Reino Unido ⇄ España y toda Europa, desde 2013.',
    navTitle: 'Navegación',
    contactTitle: 'Contacto',
    langTitle: 'Idioma',
    rights: 'Todos los derechos reservados.',
    top: 'Volver arriba',
  },

  notFound: {
    title: 'Página no encontrada',
    text: 'Parece que esta carretera no lleva a ninguna parte. Vuelve a la página de inicio.',
    cta: 'Volver al inicio',
  },
};

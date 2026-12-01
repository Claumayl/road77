// English text. Lines marked TO CONFIRM state facts that were filled in when the site
// was redesigned and still need to be checked by Road77 (the same lines are marked in
// ro.mjs and es.mjs).
export default {
  code: 'en',
  locale: 'en_GB',
  langName: 'English',

  meta: {
    title: 'Road77 · Express freight UK ⇄ Spain and across Europe, with tail lift and ADR',
    description:
      'Road77: express international freight for businesses, with 2.5 t and 3.5 t vehicles fitted with a tail lift. ADR transport, a direct UK ⇄ Spain route, depots in Luton, Burgos and Brașov, runs in 15 European countries.',
  },

  brandLine: ['Transport Express', 'International'],
  skip: 'Skip to content',
  menu: 'Menu',
  language: 'Language',

  nav: {
    capabilities: 'Lift · ADR',
    route: 'UK ⇄ ES',
    services: 'Services',
    coverage: 'Depots',
    about: 'About us',
    contact: 'Contact',
    quote: 'Get a quote',
  },

  hero: {
    eyebrow: 'Express transport · UK ⇄ Spain and all of Europe',
    title: 'Express freight with <em>tail lift</em> and <em>ADR</em>, across Europe.',
    lead: '2.5 t and 3.5 t vehicles with a hydraulic tail lift, ready for dangerous goods. Our main route links the UK and Spain through our depots in Luton and Burgos, and Brașov covers the east of Europe.',
    points: [
      'A tail lift on every vehicle', // TO CONFIRM
      'ADR-certified drivers',
      'Door to door, no transshipment',
      'Direct line to your driver',
    ],
    primary: 'Get a quote',
    secondary: 'Call us',
    mapAlt:
      'Map of Europe with the Road77 network. The main route Luton – Dover – Calais – Paris – Bordeaux – Burgos – Madrid is highlighted, with links to the UK, Scandinavia, Germany, Italy, Romania and Greece. In front, two Road77 trucks with a tail lift and ADR plates.',
    routeTag: 'Main route',
    routeLabel: 'UK ⇄ Spain',
    crossing: 'Dover – Calais',
  },

  // Map labels. Country codes and sea ids match src/network.mjs.
  map: {
    countries: {
      IE: 'Ireland', GB: 'United Kingdom', FR: 'France', ES: 'Spain', PT: 'Portugal', DE: 'Germany',
      PL: 'Poland', IT: 'Italy', RO: 'Romania', BG: 'Bulgaria', GR: 'Greece', NO: 'Norway',
      SE: 'Sweden', UA: 'Ukraine', TR: 'Türkiye',
    },
    seas: {
      atlantic: 'Atlantic Ocean', med: 'Mediterranean Sea', baltic: 'Baltic Sea', black: 'Black Sea',
    },
  },

  // City names, keyed by the ids in src/network.mjs.
  cityNames: {
    aberdeen: 'Aberdeen', glasgow: 'Glasgow', liverpool: 'Liverpool', cardiff: 'Cardiff', luton: 'Luton', dublin: 'Dublin',
    oslo: 'Oslo', stockholm: 'Stockholm', gothenburg: 'Gothenburg', copenhagen: 'Copenhagen',
    rotterdam: 'Rotterdam', ghent: 'Ghent', hamburg: 'Hamburg', wuppertal: 'Wuppertal', karlsruhe: 'Karlsruhe', nuremberg: 'Nuremberg',
    paris: 'Paris', lyon: 'Lyon', marseille: 'Marseille',
    burgos: 'Burgos', madrid: 'Madrid', porto: 'Porto', lisbon: 'Lisbon',
    turin: 'Turin', milan: 'Milan', bologna: 'Bologna',
    brasov: 'Brașov', bucharest: 'Bucharest', sofia: 'Sofia', athens: 'Athens', lefkada: 'Lefkada', zakynthos: 'Zakynthos', crete: 'Crete',
    bordeaux: 'Bordeaux', // a stop on the main route, not a listed city
  },
  regionNames: {
    ukie: 'United Kingdom and Ireland', nordic: 'Scandinavia', benelux: 'Benelux and Germany', france: 'France',
    iberia: 'Spain and Portugal', italy: 'Italy', east: 'Romania, Bulgaria and Greece',
  },

  // The tail lift drawing in the "Lift · ADR" section, and the call-outs on the trucks.
  lift: {
    alt: 'A tail lift raises a pallet of ADR drums from the ground and loads it into a Road77 vehicle',
    lift: 'TAIL LIFT',
    adr: 'ADR',
    caption: 'ADR drums lifted from the ground straight into the vehicle, with no loading dock and no forklift.',
  },

  // `count` values are worked out from src/network.mjs when the site is built.
  stats: [
    { value: '2013', label: 'the year we hit the road' },
    { value: '13', label: 'years of international transport' },
    { count: 'cities', label: 'cities with bases and runs' },
    { count: 'countries', label: 'European countries covered' },
  ],

  capabilities: {
    kicker: 'Equipment',
    title: 'Tail lift and ADR transport',
    lead: 'Two things that make the difference on an express run: we load anywhere, with no dock, and we carry dangerous goods under ADR.',
    items: [
      {
        icon: 'lift',
        visual: 'lift',
        title: 'Tail lift',
        text: 'Every vehicle has a hydraulic tail lift at the rear. The cargo goes from the ground straight into the vehicle, wherever the loading point is: a building site, a shop, a farm or a back street.',
        points: [
          'Loading and unloading straight from the ground',
          'No loading dock and no forklift needed on site',
          'Pallets, drums, machinery and heavy cargo',
        ],
      },
      {
        icon: 'adr',
        visual: 'adr',
        title: 'ADR transport',
        text: 'We carry packaged dangerous goods at the same speed as any other express run, with the plates, kit and paperwork that ADR requires.',
        points: [
          'ADR-certified drivers',
          'Vehicles equipped and marked to ADR requirements',
          'Drums, canisters, IBCs and palletised cargo',
        ],
      },
    ],
  },

  route: {
    kicker: 'Main route',
    title: 'UK ⇄ Spain, door to door',
    lead: 'Our busiest run: from our depot near London, in Luton, to our depot in Burgos, by road through France, and on to anywhere in Spain and Portugal. We drive it in both directions.',
    stops: [
      { name: 'Luton', note: 'UK depot · collection anywhere in Great Britain' },
      { name: 'Dover – Calais', note: 'Channel crossing' },
      { name: 'Paris', note: 'Through France on the motorway' },
      { name: 'Bordeaux', note: 'Down to the Spanish border' },
      { name: 'Burgos', note: 'Spanish depot · the hub of the route' },
      { name: 'Madrid · Lisbon', note: 'Delivery across Spain and Portugal' },
    ],
    facts: [
      { value: '2–3 days', label: 'usual transit time, door to door' }, // TO CONFIRM
      { value: 'Every week', label: 'departures in both directions' }, // TO CONFIRM
      { value: 'Customs', label: 'we work with your customs agent on the post-Brexit export and import papers' }, // TO CONFIRM
    ],
    cta: 'Get a UK ⇄ Spain quote',
  },

  fleet: {
    kicker: 'Fleet',
    title: 'Two sizes, the same kit',
    lead: 'We choose the vehicle to suit the cargo: 3.5 t for volume and pallets, 2.5 t for smaller, faster runs. Both have a tail lift and are equipped for ADR.',
    hint: 'Point at a vehicle to lower its tail lift.',
    items: [
      {
        kind: '35',
        name: '3.5 t box truck',
        tag: 'Tail lift · ADR',
        // TO CONFIRM: all figures
        specs: [
          ['Payload', 'up to about 1,000 kg'],
          ['Cargo box', 'about 4.2 × 2.1 × 2.2 m'],
          ['Euro pallets', 'up to 8'],
          ['Tail lift', 'up to 500 kg'],
        ],
      },
      {
        kind: '25',
        name: '2.5 t box van',
        tag: 'Tail lift · ADR',
        // TO CONFIRM: all figures
        specs: [
          ['Payload', 'up to about 700 kg'],
          ['Cargo box', 'about 3.2 × 1.8 × 1.9 m'],
          ['Euro pallets', 'up to 4'],
          ['Tail lift', 'up to 500 kg'],
        ],
      },
    ],
    note: 'Typical figures; we confirm the exact capacity with your quote.',
  },

  services: {
    kicker: 'Services',
    title: 'What we carry, and how',
    lead: 'Express runs for businesses, with 2.5 t and 3.5 t vehicles: big enough for your cargo, fast enough to get it there on time.',
    items: [
      {
        icon: 'van',
        title: 'Dedicated express transport',
        text: 'One vehicle for your cargo alone. We load, drive straight to the destination and deliver with no needless stops and no transshipment.',
      },
      {
        icon: 'boxes',
        title: 'Groupage and pallets',
        text: 'Only a few pallets? We take them on a run that is already planned, at a fair price for your volume.',
      },
      {
        icon: 'route',
        title: 'Regular runs for businesses',
        text: 'Fixed routes, weekly or on request, for manufacturers, distributors and freight forwarders who need a steady partner.',
      },
      {
        icon: 'clock',
        title: 'Urgent deliveries',
        text: 'Parts, machinery, cargo that stops production if it is late. We leave as soon as possible and you stay in direct contact with the driver.',
      },
    ],
  },

  story: {
    kicker: 'About us',
    title: 'Our story',
    paragraphs: [
      'It all started in 2013, out of a need: the need to survive. We had lost everything through a mistake, but we learned a lot, and it made us stronger.',
      'The Road77 story begins with an Iveco that we had to repair before putting it on the road. We had no money for a new one, but it was exactly what we needed.',
      'In 13 years of transport we have learned that there is no such thing as luck: God puts the right people in your path, and you just have to hold on through the hard times. On the hard days, sacrifice goes hand in hand with loyalty to those who stood by you.',
      'Perfection does not exist, but there is always room to do better. We do not say we are the best; we say we work on it every day. We have grown slowly and surely, and today we are not just a team, but a family.',
    ],
    quote: 'We are not a team, but a family.',
    signature: 'The founder of Road77',
    imageAlt: 'The Road77 International shield on a yellow road map, with tyre tracks',
  },

  coverage: {
    kicker: 'Depots and coverage',
    title: 'Depots and bases in Europe',
    lead: 'The depots in Luton, Burgos and Brașov are the anchor points of the network: cargo is collected there, grouped and sent on. From them and from our other bases we cover the cities below.',
    depotTag: 'Depot',
    // `id` and `near` are city ids from src/network.mjs.
    depots: [
      { id: 'luton', country: 'United Kingdom', near: ['glasgow', 'liverpool', 'cardiff', 'dublin'] },
      { id: 'burgos', country: 'Spain', near: ['madrid', 'porto', 'lisbon'] },
      { id: 'brasov', country: 'Romania', near: ['bucharest', 'sofia', 'athens'] },
    ],
    citiesTitle: 'Cities with bases and frequent runs',
    stripLabel: 'Depots and bases',
    other: { title: 'Somewhere else?', text: 'If your city is not on the list, ask us: most of the time we go there too.', cta: 'Ask us' },
  },

  steps: {
    kicker: 'How we work',
    title: 'Three steps to delivery',
    items: [
      {
        title: 'Tell us what needs moving',
        text: 'What cargo, from where, to where and by when. Tell us too if it is ADR cargo or if a tail lift is needed.',
      },
      {
        title: 'Get the price and the date',
        text: 'We answer as quickly as we can, with a clear price and the day we can load.',
      },
      {
        title: 'We collect and deliver',
        text: 'The vehicle comes to you, the cargo goes straight to its destination, and you hear from us as soon as it is handed over.',
      },
    ],
  },

  faq: {
    kicker: 'Questions',
    title: 'What customers ask us',
    items: [
      {
        q: 'Which ADR goods do you carry?',
        // TO CONFIRM: classes excluded
        a: 'Packaged dangerous goods: drums, canisters, IBCs and pallets, within the limits allowed for light vehicles. Send us the UN number and ADR class with your request and we will confirm straight away. We do not carry explosives (class 1) or radioactive material (class 7).',
      },
      {
        q: 'Do I need a loading dock or a forklift?',
        a: 'No. Our vehicles have a hydraulic tail lift, so the cargo goes up and down straight from the ground, even at addresses with no loading dock.',
      },
      {
        q: 'How long does a UK – Spain run take?',
        // TO CONFIRM: transit time
        a: 'Usually 2–3 days door to door, depending on the collection address, the Dover – Calais crossing and the customs papers. For urgent cargo we leave as soon as we can.',
      },
      {
        q: 'Do you go to cities that are not on the list?',
        a: 'Most of the time, yes. The list shows the cities where we have bases and frequent runs; send us the exact address and we will tell you how we can cover it.',
      },
      {
        q: 'How is the price worked out?',
        a: 'From the distance, the weight and volume, how urgent the run is and any special needs such as ADR or a tail lift. You get one clear price, with no hidden extras.',
      },
      {
        q: 'Do you deal with customs paperwork after Brexit?',
        // TO CONFIRM
        a: 'Freight between the UK and the EU needs export and import declarations. We work with your customs agent, or put you in touch with one, so the cargo crosses the border without delay.',
      },
    ],
  },

  contact: {
    kicker: 'Contact',
    title: 'Get a quote',
    lead: 'Give us a few details about the transport and we will come back with a price. For urgent jobs, the phone is the fastest way to reach us.',
    phone: 'Phone',
    email: 'E-mail',
    whatsapp: 'WhatsApp',
    whatsappCta: 'Message us on WhatsApp',
    whatsappText: 'Hello! I would like a transport quote.',
    form: {
      name: 'Contact person',
      company: 'Company',
      phone: 'Phone',
      email: 'E-mail',
      from: 'Collection from',
      to: 'Delivery to',
      placePh: 'City, country',
      date: 'Preferred date',
      needs: 'Special requirements',
      adr: 'ADR cargo',
      lift: 'Tail lift needed',
      details: 'Cargo details',
      detailsPh: 'Type of cargo, number of pallets, weight, dimensions, ADR class if applicable…',
      optional: 'optional',
      submit: 'Send request',
      sending: 'Sending…',
      privacy: 'We use your details only to answer this request.',
      success: 'Thank you! We have received your request and will get back to you as soon as we can.',
      fallback:
        'We could not send the request from the site, so we opened your e-mail app with the message already written. Press “Send” there, or give us a call.',
      error: 'The request could not be sent. Please call us or write to us by e-mail.',
      mailSubject: 'Transport quote request',
    },
  },

  footer: {
    tagline: 'Express international freight transport, with tail lift and ADR. UK ⇄ Spain and across Europe, since 2013.',
    navTitle: 'Navigation',
    contactTitle: 'Contact',
    langTitle: 'Language',
    rights: 'All rights reserved.',
    top: 'Back to top',
  },

  notFound: {
    title: 'Page not found',
    text: 'This road does not seem to lead anywhere. Head back to the home page.',
    cta: 'Back home',
  },
};

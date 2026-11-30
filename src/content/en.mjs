export default {
  code: 'en',
  locale: 'en_GB',
  langName: 'English',

  meta: {
    title: 'Road77 · Express international freight with tail lift and ADR',
    description:
      'Road77: express international freight transport for businesses, with 2.5 t and 3.5 t vehicles fitted with a tail lift. ADR transport, depots in Burgos, Brașov and the UK, runs in 15 European countries.',
  },

  brandLine: ['Transport Express', 'International'],
  skip: 'Skip to content',
  menu: 'Menu',
  language: 'Language',

  nav: {
    home: 'Home',
    capabilities: 'Lift · ADR',
    services: 'Services',
    coverage: 'Depots',
    about: 'About us',
    contact: 'Contact',
    quote: 'Get a quote',
  },

  hero: {
    eyebrow: 'Express international transport · since 2013',
    title: 'Express freight with <em>tail lift</em> and <em>ADR</em>, across Europe.',
    lead: '2.5 t and 3.5 t vehicles, fitted with a tail lift and ready for dangerous goods. Depots in Burgos, Brașov and the UK, dedicated runs in 15 European countries.',
    primary: 'Get a quote',
    secondary: 'Call us',
    imageAlt:
      'A Road77 van and box truck on the motorway, with a map of Europe and the cities served behind them',
  },

  // The drawing next to the headline: a tail lift loading ADR drums.
  lift: {
    alt: 'A tail lift raises a pallet of ADR drums from the ground and loads it into a Road77 vehicle',
    lift: 'TAIL LIFT',
    adr: 'ADR',
    caption: 'ADR drums lifted from the ground straight into the vehicle, with no loading dock and no forklift.',
  },

  stats: [
    { value: '2013', label: 'the year we hit the road' },
    { value: '13', label: 'years of international transport' },
    { value: '33', label: 'cities with bases and runs' },
    { value: '15', label: 'European countries covered' },
  ],

  capabilities: {
    kicker: 'Equipment',
    title: 'Tail lift and ADR transport',
    lead: 'Two things that make the difference on an express run: we load anywhere, with no dock, and we carry dangerous goods under ADR.',
    items: [
      {
        icon: 'lift',
        title: 'Tail lift',
        text: 'Vehicles with a hydraulic tail lift at the rear. The cargo goes from the ground straight into the vehicle, wherever the loading point is.',
        points: [
          'Loading and unloading straight from the ground',
          'No loading dock and no forklift needed on site',
          'Pallets, drums, machinery and heavy cargo',
        ],
      },
      {
        icon: 'adr',
        title: 'ADR transport',
        text: 'We carry packaged dangerous goods at the same speed as any other express run.',
        points: [
          'ADR-certified drivers',
          'Vehicles equipped and marked to ADR requirements',
          'Drums, canisters and palletised cargo',
        ],
      },
      {
        icon: 'depot',
        title: 'Depots in Europe',
        text: 'Burgos, Brașov and the UK, plus bases across the rest of the network. Your cargo has somewhere to be collected and somewhere to leave from.',
        chips: ['Burgos', 'Brașov', 'United Kingdom'],
      },
      {
        icon: 'van',
        title: '2.5 t and 3.5 t fleet',
        text: 'We run 2.5 t and 3.5 t vehicles and choose the right one for the volume and weight of your cargo.',
        chips: ['2.5 t', '3.5 t'],
      },
    ],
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
    lead: 'The depots in Burgos, Brașov and the UK are the anchor points of the network. From there and from our other bases we cover 33 cities in 15 countries.',
    depotTag: 'Depot',
    // `city` must match the spelling used in `regions` below, so the city gets marked there too.
    depots: [
      { city: 'Burgos', country: 'Spain', near: ['Madrid', 'Porto', 'Lisbon'] },
      { city: 'Brașov', country: 'Romania', near: ['Bucharest', 'Sofia', 'Athens'] },
      { city: 'United Kingdom', country: '', near: ['Aberdeen', 'Glasgow', 'Liverpool', 'Cardiff', 'Luton'] },
    ],
    citiesTitle: 'Cities with bases and frequent runs',
    stripLabel: 'Depots and bases',
    other: { title: 'Somewhere else?', text: 'If your city is not on the list, ask us: most of the time we go there too.', cta: 'Ask us' },
    regions: [
      { name: 'United Kingdom and Ireland', cities: ['Aberdeen', 'Glasgow', 'Liverpool', 'Cardiff', 'Luton', 'Dublin'] },
      { name: 'Scandinavia', cities: ['Oslo', 'Stockholm', 'Gothenburg', 'Copenhagen'] },
      { name: 'Benelux and Germany', cities: ['Rotterdam', 'Ghent', 'Hamburg', 'Wuppertal', 'Karlsruhe', 'Nuremberg'] },
      { name: 'France', cities: ['Paris', 'Lyon', 'Marseille'] },
      { name: 'Spain and Portugal', cities: ['Burgos', 'Madrid', 'Porto', 'Lisbon'] },
      { name: 'Italy', cities: ['Turin', 'Milan', 'Bologna'] },
      { name: 'Romania, Bulgaria and Greece', cities: ['Brașov', 'Bucharest', 'Sofia', 'Athens', 'Lefkada', 'Zakynthos', 'Crete'] },
    ],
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
    tagline: 'Express international freight transport, with tail lift and ADR. Since 2013.',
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

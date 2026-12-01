// Romanian text (the default language, at "/"). Lines marked TO CONFIRM state facts that
// were filled in when the site was redesigned and still need to be checked by Road77
// (the same lines are marked in en.mjs and es.mjs).
export default {
  code: 'ro',
  locale: 'ro_RO',
  langName: 'Română',

  meta: {
    title: 'Road77 · Transport expres Marea Britanie ⇄ Spania și în toată Europa, cu lift și ADR',
    description:
      'Road77: transport expres internațional de marfă pentru companii, cu autoutilitare de 2,5 t și 3,5 t echipate cu lift hidraulic. Transport ADR, rută directă Marea Britanie ⇄ Spania, depozite în Luton, Burgos și Brașov, curse în 15 țări europene.',
  },

  brandLine: ['Transport Express', 'Internațional'],
  skip: 'Sari la conținut',
  menu: 'Meniu',
  language: 'Limbă',

  nav: {
    capabilities: 'Lift · ADR',
    route: 'UK ⇄ ES',
    services: 'Servicii',
    coverage: 'Depozite',
    about: 'Despre noi',
    contact: 'Contact',
    quote: 'Cere ofertă',
  },

  hero: {
    eyebrow: 'Transport expres · UK ⇄ Spania și toată Europa',
    title: 'Transport expres cu <em>lift</em> și <em>ADR</em> în toată Europa.',
    lead: 'Autoutilitare de 2,5 t și 3,5 t cu lift hidraulic, pregătite pentru mărfuri periculoase. Ruta noastră principală leagă Marea Britanie de Spania prin depozitele din Luton și Burgos, iar Brașovul acoperă estul Europei.',
    points: [
      'Lift hidraulic pe fiecare vehicul', // TO CONFIRM
      'Șoferi cu atestat ADR',
      'Ușă la ușă, fără transbordare',
      'Legătură directă cu șoferul',
    ],
    primary: 'Cere ofertă',
    secondary: 'Sună-ne',
    mapAlt:
      'Harta Europei cu rețeaua Road77. Ruta principală Luton – Dover – Calais – Paris – Bordeaux – Burgos – Madrid este evidențiată, alături de legăturile spre Marea Britanie, Scandinavia, Germania, Italia, România și Grecia. În față, două autoutilitare Road77 cu lift hidraulic și plăcuțe ADR.',
    routeTag: 'Ruta principală',
    routeLabel: 'UK ⇄ Spania',
    crossing: 'Dover – Calais',
  },

  // Map labels. Country codes and sea ids match src/network.mjs.
  map: {
    countries: {
      IE: 'Irlanda', GB: 'Marea Britanie', FR: 'Franța', ES: 'Spania', PT: 'Portugalia', DE: 'Germania',
      PL: 'Polonia', IT: 'Italia', RO: 'România', BG: 'Bulgaria', GR: 'Grecia', NO: 'Norvegia',
      SE: 'Suedia', UA: 'Ucraina', TR: 'Turcia',
    },
    seas: {
      atlantic: 'Oceanul Atlantic', med: 'Marea Mediterană', baltic: 'Marea Baltică', black: 'Marea Neagră',
    },
  },

  // City names, keyed by the ids in src/network.mjs.
  cityNames: {
    aberdeen: 'Aberdeen', glasgow: 'Glasgow', liverpool: 'Liverpool', cardiff: 'Cardiff', luton: 'Luton', dublin: 'Dublin',
    oslo: 'Oslo', stockholm: 'Stockholm', gothenburg: 'Göteborg', copenhagen: 'Copenhaga',
    rotterdam: 'Rotterdam', ghent: 'Gent', hamburg: 'Hamburg', wuppertal: 'Wuppertal', karlsruhe: 'Karlsruhe', nuremberg: 'Nürnberg',
    paris: 'Paris', lyon: 'Lyon', marseille: 'Marsilia',
    burgos: 'Burgos', madrid: 'Madrid', porto: 'Porto', lisbon: 'Lisabona',
    turin: 'Torino', milan: 'Milano', bologna: 'Bologna',
    brasov: 'Brașov', bucharest: 'București', sofia: 'Sofia', athens: 'Atena', lefkada: 'Lefkada', zakynthos: 'Zakynthos', crete: 'Creta',
    bordeaux: 'Bordeaux', // a stop on the main route, not a listed city
  },
  regionNames: {
    ukie: 'Marea Britanie și Irlanda', nordic: 'Scandinavia', benelux: 'Benelux și Germania', france: 'Franța',
    iberia: 'Spania și Portugalia', italy: 'Italia', east: 'România, Bulgaria și Grecia',
  },

  // The tail lift drawing in the "Lift · ADR" section, and the call-outs on the trucks.
  lift: {
    alt: 'Un lift hidraulic ridică de la sol un palet cu butoaie ADR și îl încarcă într-o autoutilitară Road77',
    lift: 'LIFT HIDRAULIC',
    adr: 'ADR',
    caption: 'Butoaie ADR ridicate de la sol direct în vehicul, fără rampă și fără stivuitor.',
  },

  // `count` values are worked out from src/network.mjs when the site is built.
  stats: [
    { value: '2013', label: 'anul în care am pornit la drum' },
    { value: '13', label: 'ani de transport internațional' },
    { count: 'cities', label: 'de orașe cu baze și curse' },
    { count: 'countries', label: 'țări europene acoperite' },
  ],

  capabilities: {
    kicker: 'Dotări',
    title: 'Lift hidraulic și transport ADR',
    lead: 'Două dotări care fac diferența la o cursă expres: încărcăm oriunde, fără rampă, și transportăm mărfuri periculoase în condiții ADR.',
    items: [
      {
        icon: 'lift',
        visual: 'lift',
        title: 'Lift hidraulic',
        text: 'Fiecare vehicul are lift hidraulic la spate. Marfa urcă de la sol direct în vehicul, oriunde ar fi punctul de încărcare: un șantier, un magazin, o fermă sau o stradă îngustă.',
        points: [
          'Încărcare și descărcare direct de la sol',
          'Fără rampă și fără stivuitor la fața locului',
          'Paleți, butoaie, utilaje și marfă grea',
        ],
      },
      {
        icon: 'adr',
        visual: 'adr',
        title: 'Transport ADR',
        text: 'Transportăm mărfuri periculoase ambalate, cu aceeași viteză ca o cursă expres obișnuită, cu plăcuțele, dotările și actele cerute de ADR.',
        points: [
          'Șoferi cu atestat ADR',
          'Vehicule echipate și semnalizate conform ADR',
          'Butoaie, canistre, IBC-uri și marfă paletizată',
        ],
      },
    ],
  },

  route: {
    kicker: 'Ruta principală',
    title: 'Marea Britanie ⇄ Spania, ușă la ușă',
    lead: 'Cea mai circulată rută a noastră: din depozitul de lângă Londra, din Luton, până la depozitul din Burgos, pe șosea prin Franța, și mai departe oriunde în Spania și Portugalia. O facem în ambele sensuri.',
    stops: [
      { name: 'Luton', note: 'Depozit UK · ridicare din toată Marea Britanie' },
      { name: 'Dover – Calais', note: 'Traversarea Canalului Mânecii' },
      { name: 'Paris', note: 'Prin Franța, pe autostradă' },
      { name: 'Bordeaux', note: 'Spre granița cu Spania' },
      { name: 'Burgos', note: 'Depozit în Spania · centrul rutei' },
      { name: 'Madrid · Lisabona', note: 'Livrare în Spania și Portugalia' },
    ],
    facts: [
      { value: '2–3 zile', label: 'tranzit obișnuit, ușă la ușă' }, // TO CONFIRM
      { value: 'Săptămânal', label: 'plecări în ambele sensuri' }, // TO CONFIRM
      { value: 'Vamă', label: 'lucrăm cu agentul tău vamal pentru actele de export și import de după Brexit' }, // TO CONFIRM
    ],
    cta: 'Cere ofertă UK ⇄ Spania',
  },

  fleet: {
    kicker: 'Flota',
    title: 'Două mărimi, aceleași dotări',
    lead: 'Alegem vehiculul după marfă: 3,5 t pentru volum și paleți, 2,5 t pentru curse mai mici și mai rapide. Ambele au lift hidraulic și sunt echipate pentru ADR.',
    hint: 'Treci cu mouse-ul peste un vehicul ca să-i cobori liftul.',
    items: [
      {
        kind: '35',
        name: 'Autoutilitară 3,5 t',
        tag: 'Lift hidraulic · ADR',
        // TO CONFIRM: all figures
        specs: [
          ['Sarcină utilă', 'până la aproximativ 1.000 kg'],
          ['Bena', 'aproximativ 4,2 × 2,1 × 2,2 m'],
          ['Europaleți', 'până la 8'],
          ['Lift hidraulic', 'până la 500 kg'],
        ],
      },
      {
        kind: '25',
        name: 'Autoutilitară 2,5 t',
        tag: 'Lift hidraulic · ADR',
        // TO CONFIRM: all figures
        specs: [
          ['Sarcină utilă', 'până la aproximativ 700 kg'],
          ['Bena', 'aproximativ 3,2 × 1,8 × 1,9 m'],
          ['Europaleți', 'până la 4'],
          ['Lift hidraulic', 'până la 500 kg'],
        ],
      },
    ],
    note: 'Valori orientative; confirmăm capacitatea exactă odată cu oferta.',
  },

  services: {
    kicker: 'Servicii',
    title: 'Ce transportăm și cum',
    lead: 'Curse expres pentru companii, cu autoutilitare de 2,5 t și 3,5 t: destul de mari pentru marfa ta, destul de rapide ca să ajungă la timp.',
    items: [
      {
        icon: 'van',
        title: 'Transport expres dedicat',
        text: 'O mașină doar pentru marfa ta. Încărcăm, plecăm direct la destinație și livrăm fără opriri inutile și fără transbordări.',
      },
      {
        icon: 'boxes',
        title: 'Grupaj și paleți',
        text: 'Ai doar câțiva paleți? Îi luăm pe o cursă deja planificată, la un cost corect pentru volumul tău.',
      },
      {
        icon: 'route',
        title: 'Curse regulate pentru firme',
        text: 'Rute fixe, săptămânale sau la cerere, pentru producători, distribuitori și case de expediții care au nevoie de un partener constant.',
      },
      {
        icon: 'clock',
        title: 'Livrări urgente',
        text: 'Piese, utilaje, marfă care oprește producția dacă întârzie. Plecăm în cel mai scurt timp, iar tu ții legătura direct cu șoferul.',
      },
    ],
  },

  story: {
    kicker: 'Despre noi',
    title: 'Povestea noastră',
    paragraphs: [
      'Totul a început în 2013, dintr-o nevoie: cea de supraviețuire. Pierduserăm totul dintr-o greșeală, dar am învățat multe și asta ne-a făcut mai puternici.',
      'Povestea Road77 începe cu un Iveco pe care a trebuit să îl reparăm înainte de a-l pune la drum. Nu aveam bani de unul nou, dar a fost exact ce trebuia.',
      'În 13 ani de transport am învățat că nu există noroc: Dumnezeu îți scoate oamenii potriviți în cale, iar tu trebuie doar să nu renunți la greu. În zilele grele, sacrificiul se îmbină cu loialitatea față de cei care ți-au fost alături.',
      'Perfecțiunea nu există, dar mereu e loc de mai bine. Nu spunem că suntem cei mai buni, spunem că lucrăm la asta în fiecare zi. Am crescut încet și sigur, iar astăzi nu suntem doar o echipă, ci o familie.',
    ],
    quote: 'Nu suntem o echipă, ci o familie.',
    signature: 'Fondatorul Road77',
    imageAlt: 'Emblema Road77 International pe o hartă rutieră galbenă, cu urme de anvelope',
  },

  coverage: {
    kicker: 'Depozite și acoperire',
    title: 'Depozite și baze în Europa',
    lead: 'Depozitele din Luton, Burgos și Brașov sunt punctele de sprijin ale rețelei: aici marfa e preluată, grupată și trimisă mai departe. De acolo și din celelalte baze acoperim orașele de mai jos.',
    depotTag: 'Depozit',
    // `id` and `near` are city ids from src/network.mjs.
    depots: [
      { id: 'luton', country: 'Marea Britanie', near: ['glasgow', 'liverpool', 'cardiff', 'dublin'] },
      { id: 'burgos', country: 'Spania', near: ['madrid', 'porto', 'lisbon'] },
      { id: 'brasov', country: 'România', near: ['bucharest', 'sofia', 'athens'] },
    ],
    citiesTitle: 'Orașe cu baze și curse frecvente',
    stripLabel: 'Depozite și baze',
    other: { title: 'Altă destinație?', text: 'Dacă orașul tău nu e pe listă, întreabă-ne: de cele mai multe ori ajungem și acolo.', cta: 'Întreabă-ne' },
  },

  steps: {
    kicker: 'Cum lucrăm',
    title: 'Trei pași până la livrare',
    items: [
      {
        title: 'Ne spui ce ai de dus',
        text: 'Ce marfă, de unde, până unde și până când. Spune-ne și dacă e marfă ADR sau dacă e nevoie de lift.',
      },
      {
        title: 'Primești prețul și data',
        text: 'Îți răspundem cât de repede putem, cu un preț clar și cu ziua în care putem încărca.',
      },
      {
        title: 'Ridicăm și livrăm',
        text: 'Mașina vine la tine, marfa pleacă direct la destinație și afli imediat când a fost predată.',
      },
    ],
  },

  faq: {
    kicker: 'Întrebări',
    title: 'Ce ne întreabă clienții',
    items: [
      {
        q: 'Ce mărfuri ADR transportați?',
        // TO CONFIRM: classes excluded
        a: 'Mărfuri periculoase ambalate: butoaie, canistre, IBC-uri și paleți, în limitele permise pentru autoutilitare. Trimite-ne numărul ONU și clasa ADR odată cu cererea și îți confirmăm imediat. Nu transportăm explozivi (clasa 1) și materiale radioactive (clasa 7).',
      },
      {
        q: 'Am nevoie de rampă sau de stivuitor?',
        a: 'Nu. Vehiculele noastre au lift hidraulic, așa că marfa urcă și coboară direct de la sol, chiar și la adrese fără rampă de încărcare.',
      },
      {
        q: 'Cât durează un transport Marea Britanie – Spania?',
        // TO CONFIRM: transit time
        a: 'De obicei 2–3 zile ușă la ușă, în funcție de adresa de ridicare, de traversarea Dover – Calais și de actele vamale. Pentru marfă urgentă plecăm cât de repede putem.',
      },
      {
        q: 'Mergeți și în orașe care nu sunt pe listă?',
        a: 'De cele mai multe ori, da. Lista arată orașele unde avem baze și curse dese; trimite-ne adresa exactă și îți spunem cum o putem acoperi.',
      },
      {
        q: 'Cum se calculează prețul?',
        a: 'În funcție de distanță, de greutate și volum, de cât de urgentă e cursa și de cerințele speciale, cum ar fi ADR sau liftul. Primești un preț clar, fără costuri ascunse.',
      },
      {
        q: 'Vă ocupați și de actele vamale de după Brexit?',
        // TO CONFIRM
        a: 'Transporturile între Marea Britanie și UE au nevoie de declarații de export și de import. Lucrăm cu agentul tău vamal sau te punem în legătură cu unul, ca marfa să treacă granița fără întârzieri.',
      },
    ],
  },

  contact: {
    kicker: 'Contact',
    title: 'Cere o ofertă',
    lead: 'Spune-ne câteva detalii despre transport și revenim cu un preț. Pentru urgențe, cel mai repede ne prinzi la telefon.',
    phone: 'Telefon',
    email: 'E-mail',
    whatsapp: 'WhatsApp',
    whatsappCta: 'Scrie-ne pe WhatsApp',
    whatsappText: 'Bună ziua! Aș dori o ofertă de transport.',
    form: {
      name: 'Persoană de contact',
      company: 'Firmă',
      phone: 'Telefon',
      email: 'E-mail',
      from: 'Ridicare din',
      to: 'Livrare în',
      placePh: 'Oraș, țară',
      date: 'Data dorită',
      needs: 'Cerințe speciale',
      adr: 'Marfă ADR',
      lift: 'Este nevoie de lift hidraulic',
      details: 'Detalii despre marfă',
      detailsPh: 'Tipul mărfii, număr de paleți, greutate, dimensiuni, clasa ADR dacă e cazul…',
      optional: 'opțional',
      submit: 'Trimite cererea',
      sending: 'Se trimite…',
      privacy: 'Folosim datele tale doar ca să îți răspundem la această cerere.',
      success: 'Mulțumim! Am primit cererea ta și revenim cât de repede putem.',
      fallback:
        'Nu am putut trimite cererea de pe site, așa că am deschis aplicația ta de e-mail cu mesajul gata scris. Apasă „Trimite” acolo sau sună-ne.',
      error: 'Cererea nu a putut fi trimisă. Te rugăm să ne suni sau să ne scrii pe e-mail.',
      mailSubject: 'Cerere de ofertă transport',
    },
  },

  footer: {
    tagline: 'Transport expres internațional de marfă, cu lift hidraulic și ADR. Marea Britanie ⇄ Spania și toată Europa, din 2013.',
    navTitle: 'Navigare',
    contactTitle: 'Contact',
    langTitle: 'Limbă',
    rights: 'Toate drepturile rezervate.',
    top: 'Înapoi sus',
  },

  notFound: {
    title: 'Pagina nu a fost găsită',
    text: 'Se pare că drumul acesta nu duce nicăieri. Întoarce-te pe prima pagină.',
    cta: 'Înapoi acasă',
  },
};

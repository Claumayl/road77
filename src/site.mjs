// Company details used on every page, in every language.
//
// Phone, e-mail and registration details were copied from the previous road77.ro
// site (2014). Confirm they are still current.

export const site = {
  name: 'Road77',
  legalName: 'Road 77 International SRL',
  cui: 'RO32342150',
  regCom: 'J08/1514/2013',
  domain: 'road77.ro',
  url: 'https://road77.ro',
  founded: 2013,

  // Main phone number. `phoneRaw` is the same number with no spaces, for tel: links.
  phone: '+40 743 277 779',
  phoneRaw: '+40743277779',

  // WhatsApp number, digits only (country code first, no "+").
  // Assumed to be the main phone number - change it if WhatsApp is on another one.
  whatsapp: '40743277779',

  // The mailbox that receives quote requests. quote.php sends to it.
  email: 'contact@road77.ro',

  // Address the server sends quote e-mails from. Must be on the site's own domain.
  mailFrom: 'no-reply@road77.ro',

  // Languages, in menu order. The first one lives at "/", the others at "/<code>/".
  languages: ['ro', 'en', 'es'],
};

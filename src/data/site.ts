// Company and contact details used in the footer, /company, /contact and
// /privacy. Anything in [square brackets] is a placeholder and is highlighted
// on the site until replaced with the real value.

export const company = {
  brand: 'Viktorious Global',
  legalName: '[Legal name of the company]',
  legalForm: '[legal form, e.g. d.o.o. or preduzetnik]',
  seatAddress: '[Seat address, postcode, city], Serbia',
  maticniBroj: '[matični broj]',
  pib: '[PIB]',
  vat: '[VAT (PDV) number, if registered]',
  registry: 'Registered with the Serbian Business Registers Agency (APR)',
  email: '[email]@viktoriousglobal.com',
  phoneNo: '+47 458 94 807',
  phoneRs: '+381 65 244 8410',
  calendarUrl: '', // e.g. a Google Calendar or Cal.com booking link
  linkedinUrl: 'https://www.linkedin.com/in/ognjen-radakovic-53067319b/', // Ognjen's LinkedIn profile
  domain: 'viktoriousglobal.com',
};

// Tally form IDs. Create the two forms in Tally (see docs/forms.md) and paste
// the ID from the share link, e.g. https://tally.so/r/wA1bCd -> 'wA1bCd'.
export const forms = {
  buyerRfq: '',
  manufacturer: '',
};

export const nav = [
  { href: '/en/buyers/', label: 'For buyers' },
  { href: '/en/manufacturers/', label: 'For manufacturers' },
  { href: '/en/company/', label: 'Company' },
  { href: '/en/contact/', label: 'Contact' },
];

import { t, type Lang } from '../i18n';

// Company and contact details used in the footer, /company, /contact and
// /privacy. Anything in [square brackets] is a placeholder and is highlighted
// on the site until replaced with the real value.

export const company = {
  brand: 'Viktorious Group',
  legalName: '[Legal name of the company]',
  legalForm: '[legal form, e.g. d.o.o. or preduzetnik]',
  seatAddress: '[Seat address, postcode, city]', // the country is added per language
  maticniBroj: '[matični broj]',
  pib: '[PIB]',
  vat: '[VAT (PDV) number, if registered]',
  email: '[email]@viktoriousgroup.com',
  phoneNo: '+47 458 94 807',
  phoneRs: '+381 65 244 8410',
  calendarUrl: '', // e.g. a Google Calendar or Cal.com booking link
  linkedinUrl: 'https://www.linkedin.com/in/ognjen-radakovic-53067319b/', // Ognjen's LinkedIn profile
  domain: 'viktoriousgroup.com',
};

// Where the sites live now. They become the real domains
// (viktoriousgroup.com, ai., studio. and brend.viktoriousgroup.com) once those are connected.
export const siteUrls = {
  global: 'https://viktorious-group.vercel.app',
  ai: 'https://viktorious-ai.vercel.app', // also in the redirects in vercel.json and in links in src/content/pages
  studio: 'https://viktorious-studio.vercel.app', // the demos; also in the redirects in vercel.json and ai/vercel.json
  brend: 'https://viktorious-brend.vercel.app', // Online brending; leads to Studio, which leads to AI
  us: 'https://viktorious-sales.vercel.app', // sales outsourcing for the US market; no domain chosen yet
};

// Tally form IDs. Create the forms in Tally (see docs/forms.md) and paste
// the ID from the share link, e.g. https://tally.so/r/wA1bCd -> 'wA1bCd'.
export const forms = {
  sales: '',
  buyerRfq: '',
  manufacturer: '',
  ai: '', // Viktorious AI site
  studio: '', // Viktorious Studio site
  us: '', // Viktorious Sales, US site
};

// Company details in a given language. While a value is still a [placeholder],
// the placeholder text is shown in that language; once you type the real
// value above, it is used on every language version.
export function companyFor(lang: Lang) {
  const c = t(lang).company;
  const ph = (v: string, alt: string) => (v.startsWith('[') ? alt : v);
  return {
    ...company,
    legalName: ph(company.legalName, c.legalNamePh),
    legalForm: ph(company.legalForm, c.legalFormPh),
    seatAddress: `${ph(company.seatAddress, c.seatPh)}, ${t(lang).country}`,
    vat: ph(company.vat, c.vatPh),
    // Says "registered" only once the real matični broj is typed in above.
    registry: company.maticniBroj.startsWith('[') ? t(lang).registryPending : t(lang).registry,
  };
}

// Short interface text: header, footer and the labels inside the drawn phones.
import type { Lang } from '../../../src/i18n';

const sr = {
  site: 'Online brending',
  homeAria: 'Online brending, Viktorious Group, početna strana',
  nav: { path: 'Put mušterije', ai: 'AI preporuke', identity: 'Šta da sredite', review: 'Besplatan pregled' },
  check: 'Proverite svoju firmu',
  tagline: 'Šta ljudi vide kad traže vašu firmu i šta prvo da popravite.',
  partOf: 'Online brending je deo firme',
  studio: 'Primeri sajtova:',
  privacy: 'Privatnost',
  company: 'Podaci o firmi',
  phone: {
    query: 'vodoinstalater užice',
    name: 'Vodoinstalater Primerović',
    noPhotos: 'Nema slika', noSite: 'Nema sajta', noReviews: 'Nema ocena',
    oldPhone: 'Stari broj telefona',
    oldNote: 'Broj više nije u upotrebi',
    profile: 'Google profil', trade: 'Vodoinstalater, Užice',
    review: '„Došao na vreme i počistio za sobom.“', stars: 'Ocena: pet od pet zvezdica',
    open: 'Otvoreno do 18 h', call: 'Pozovite', site: 'Sajt',
    siteText: 'Popravka cevi i bojlera u Užicu i okolini',
    photos: 'Slike završenih poslova',
    label: 'Primer, izmišljena firma.',
  },
};
export type BrendUi = typeof sr;
const en: BrendUi = {
  site: 'Online Branding',
  homeAria: 'Online Branding, Viktorious Group, home',
  nav: { path: 'The customer’s path', ai: 'AI recommendations', identity: 'What to fix', review: 'Free review' },
  check: 'Check your business',
  tagline: 'What people see when they look up your business, and what to fix first.',
  partOf: 'Online Branding is part of',
  studio: 'Example websites:',
  privacy: 'Privacy',
  company: 'Company details',
  phone: {
    query: 'plumber užice',
    name: 'Primerović Plumbing',
    noPhotos: 'No photos', noSite: 'No website', noReviews: 'No reviews',
    oldPhone: 'Old phone number',
    oldNote: 'Number no longer in use',
    profile: 'Google profile', trade: 'Plumber, Užice',
    review: '“Came on time and cleaned up afterwards.”', stars: 'Rating: five out of five stars',
    open: 'Open until 18:00', call: 'Call', site: 'Website',
    siteText: 'Pipe and boiler repairs in and around Užice',
    photos: 'Photos of finished jobs',
    label: 'Example, invented business.',
  },
};
export const uiFor = (lang: Lang): BrendUi => (lang === 'sr' ? sr : en);

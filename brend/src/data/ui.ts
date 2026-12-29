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
    oldPhone: 'Stari broj, niko se ne javlja',
    tabs: ['Sve', 'Mapa', 'Slike', 'Sajtovi'],
    others: [
      { name: 'Vodo servis Uzorak', score: '4,7', count: 52, open: 'Otvoreno do 17 h' },
      { name: 'Majstor Probić', score: '4,5', count: 18, open: 'Otvoreno do 20 h' },
    ],
    score: '4,9', count: 37, route: 'Putanja',
    profile: 'Google profil', trade: 'Vodoinstalater, Užice',
    review: '„Došao na vreme i počistio za sobom.“', stars: 'Ocena: pet od pet zvezdica',
    open: 'Otvoreno do 18 h', call: 'Pozovite', site: 'Sajt',
    photos: 'Slike završenih poslova',
    label: 'Primer, izmišljene firme i ocene. U pravoj pretrazi redosled može da bude drugačiji.',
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
    oldPhone: 'Old number, nobody answers',
    tabs: ['All', 'Map', 'Photos', 'Websites'],
    others: [
      { name: 'Sample Plumbing', score: '4.7', count: 52, open: 'Open until 17:00' },
      { name: 'Testić Repairs', score: '4.5', count: 18, open: 'Open until 20:00' },
    ],
    score: '4.9', count: 37, route: 'Route',
    profile: 'Google profile', trade: 'Plumber, Užice',
    review: '“Came on time and cleaned up afterwards.”', stars: 'Rating: five out of five stars',
    open: 'Open until 18:00', call: 'Call', site: 'Website',
    photos: 'Photos of finished jobs',
    label: 'Example, with invented businesses and ratings. In a real search the order may differ.',
  },
};
export const uiFor = (lang: Lang): BrendUi => (lang === 'sr' ? sr : en);

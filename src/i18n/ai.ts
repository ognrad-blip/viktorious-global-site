// Interface text used only on Viktorious AI (the site in ai/). It is published
// in Serbian and English; the Norwegian entry points to English so the types
// stay simple, and is replaced when that site gets a Norwegian version.
import type { Lang } from './index';

const sr = {
  homeAria: 'Viktorious AI, početna strana',
  tagline: 'Sajtovi, AI asistenti i automatizacija za firme u Srbiji i regionu.',
  partOf: 'Viktorious AI je deo firme',
  nav: { services: 'Usluge', examples: 'Primeri', studio: 'Studio', team: 'Tim', contact: 'Kontakt' },
  home: {
    eyebrow: 'Za firme u Srbiji i regionu',
    demosBtn: 'Isprobajte demoe',
    contactBtn: 'Recite mi šta vas muči',
    flowLabel: 'Kako posao teče kada se rešenja spoje',
    areasEyebrow: 'Šta radimo',
    areasHeading: 'Sedam oblasti. Svaka radi i sama.',
    readMore: 'Pročitajte više',
    studioEyebrow: 'Viktorious Studio',
    studioHeading: 'Ne morate da nam verujete na reč.',
    studioText: 'Otvorite demo i koristite ga kao što biste na poslu. Bez registracije i bez poziva pre toga.',
    studioLink: 'Svi demoi',
    exampleEyebrow: 'Primeri',
    exampleHeading: 'Da li vam je ovo poznato?',
    examplesLink: 'Svih šest primera',
    startEyebrow: 'Kako počinjemo',
    ctaHeading: 'Šta vam oduzima najviše vremena?',
    ctaText: 'Napišite mi u nekoliko rečenica. Odgovaram u roku od jednog radnog dana i kažem vam otvoreno da li AI tu pomaže.',
  },
  trades: { eyebrow: 'Sajtovi za majstore, servise i lokalne firme', heading: 'Izaberite svoju delatnost.', note: 'Firme u primerima su izmišljene. Svaki sajt se otvara u novoj kartici.', showcase: 'Otvorite izlog' },
  productsHeading: 'Sistemi i asistenti.',
  form: {
    eyebrow: 'AI, sajtovi i automatizacija',
    heading: 'Recite mi šta želite da rešite',
    note: 'Ne morate da znate koje rešenje vam treba. Dovoljno je da opišete problem.',
    title: 'Upit za Viktorious AI',
    fields: [
      'Ime, firma, funkcija',
      'Imejl i telefon',
      'Čime se firma bavi i koliko ljudi ima',
      'Šta vam oduzima vreme ili šta želite da napravite',
      'Programi i sistemi koje već koristite',
      'Demo koji vam se dopao, ako ga ima',
      'Kada biste želeli da počnete',
    ],
  },
};
export type AiUi = typeof sr;

const en: AiUi = {
  homeAria: 'Viktorious AI, home',
  tagline: 'Websites, AI assistants and automation for companies in Serbia and the region.',
  partOf: 'Viktorious AI is part of',
  nav: { services: 'Services', examples: 'Examples', studio: 'Studio', team: 'Team', contact: 'Contact' },
  home: {
    eyebrow: 'For companies in Serbia and the region',
    demosBtn: 'Try the demos',
    contactBtn: 'Tell me what slows you down',
    flowLabel: 'How the work flows once the parts are combined',
    areasEyebrow: 'What we do',
    areasHeading: 'Seven areas. Each one works on its own.',
    readMore: 'Read more',
    studioEyebrow: 'Viktorious Studio',
    studioHeading: 'You do not have to take our word for it.',
    studioText: 'Open a demo and use it as you would at work. No sign-up and no call first. The demos are in Serbian.',
    studioLink: 'All demos',
    exampleEyebrow: 'Examples',
    exampleHeading: 'Does this sound familiar?',
    examplesLink: 'All six examples',
    startEyebrow: 'How we start',
    ctaHeading: 'What takes up most of your time?',
    ctaText: 'Write me a few sentences. I reply within one working day and tell you plainly whether AI helps there.',
  },
  trades: { eyebrow: 'Websites for tradespeople, repair shops and local businesses', heading: 'Pick your line of business.', note: 'The businesses in the examples are made up. Each site opens in a new tab and is in Serbian.', showcase: 'Open the showcase' },
  productsHeading: 'Systems and assistants.',
  form: {
    eyebrow: 'AI, websites and automation',
    heading: 'Tell me what you want to solve',
    note: 'You do not need to know which solution you need. Describing the problem is enough.',
    title: 'Viktorious AI enquiry',
    fields: [
      'Name, company, role',
      'Email and phone',
      'What the company does and how many people it has',
      'What takes up your time, or what you want to build',
      'Software and systems you already use',
      'A demo you liked, if there is one',
      'When you would like to start',
    ],
  },
};

export const aiUi: Record<Lang, AiUi> = { sr, en, no: en };

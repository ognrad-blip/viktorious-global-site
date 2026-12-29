// Interface text used only on Viktorious AI (the site in ai/). It is published
// in Serbian and English; the Norwegian entry points to English so the types
// stay simple, and is replaced when that site gets a Norwegian version.
import type { Lang } from './index';

const sr = {
  homeAria: 'Viktorious AI, početna strana',
  tagline: 'Sajtovi, AI asistenti i automatizacija za firme u Srbiji i regionu.',
  partOf: 'Viktorious AI je deo firme',
  studioNote: 'Demoi koje možete sami da isprobate:',
  nav: { services: 'Usluge', examples: 'Primeri', team: 'Tim', contact: 'Kontakt' },
  home: {
    eyebrow: 'Za firme u Srbiji i regionu',
    examplesBtn: 'Pogledajte primere',
    contactBtn: 'Recite mi šta vas muči',
    flowLabel: 'Kako posao teče kada se rešenja spoje',
    areasEyebrow: 'Šta radimo',
    areasHeading: 'Sedam oblasti. Svaka radi i sama.',
    readMore: 'Pročitajte više',
    exampleEyebrow: 'Primeri',
    exampleHeading: 'Da li vam je ovo poznato?',
    examplesLink: 'Svih šest primera',
    startEyebrow: 'Kako počinjemo',
    ctaHeading: 'Šta vam oduzima najviše vremena?',
    ctaText: 'Napišite mi u nekoliko rečenica. Odgovaram u roku od jednog radnog dana i kažem vam otvoreno da li AI tu pomaže.',
  },
  form: {
    eyebrow: 'AI, sajtovi i automatizacija',
    heading: 'Recite mi šta želite da rešite',
    note: 'Ne morate da znate koje rešenje vam treba. Dovoljno je da opišete problem.',
    title: 'Upit za Viktorious AI',
    fields: [
      'Ime i firma',
      'Imejl, i telefon ako želite da vas pozovem',
      'Čime se firma bavi',
      'Šta vam oduzima vreme ili šta želite da napravite',
      'Programi i sistemi koje već koristite (nije obavezno)',
      'Kada biste želeli da počnete (nije obavezno)',
    ],
  },
};
export type AiUi = typeof sr;

const en: AiUi = {
  homeAria: 'Viktorious AI, home',
  tagline: 'Websites, AI assistants and automation for companies in Serbia and the region.',
  partOf: 'Viktorious AI is part of',
  studioNote: 'Demos you can try yourself:',
  nav: { services: 'Services', examples: 'Examples', team: 'Team', contact: 'Contact' },
  home: {
    eyebrow: 'For companies in Serbia and the region',
    examplesBtn: 'See examples',
    contactBtn: 'Tell me what slows you down',
    flowLabel: 'How the work flows once the parts are combined',
    areasEyebrow: 'What we do',
    areasHeading: 'Seven areas. Each one works on its own.',
    readMore: 'Read more',
    exampleEyebrow: 'Examples',
    exampleHeading: 'Does this sound familiar?',
    examplesLink: 'All six examples',
    startEyebrow: 'How we start',
    ctaHeading: 'What takes up most of your time?',
    ctaText: 'Write me a few sentences. I reply within one working day and tell you plainly whether AI helps there.',
  },
  form: {
    eyebrow: 'AI, websites and automation',
    heading: 'Tell me what you want to solve',
    note: 'You do not need to know which solution you need. Describing the problem is enough.',
    title: 'Viktorious AI enquiry',
    fields: [
      'Name and company',
      'Email, and phone if you want a call',
      'What the company does',
      'What takes up your time, or what you want to build',
      'Software and systems you already use (optional)',
      'When you would like to start (optional)',
    ],
  },
};

export const aiUi: Record<Lang, AiUi> = { sr, en, no: en };

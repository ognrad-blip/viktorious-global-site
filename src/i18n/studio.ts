// Interface text used only on Viktorious Studio (the site in studio/). It is
// published in Serbian and English; the Norwegian entry points to English so
// the types stay simple.
import type { Lang } from './index';

const sr = {
  homeAria: 'Viktorious Studio, početna strana',
  tagline: 'Demoi sajtova, sistema i asistenata koje možete da otvorite i isprobate sami.',
  partOf: 'Viktorious Studio je deo firme',
  aiNote: 'AI asistenti i automatizacija:',
  more: { heading: 'Treba vam više od sajta?', text: 'Kada poruke, ponude i zakazivanje počnu da oduzimaju previše vremena, deo tog posla može da preuzme AI.', link: 'Pogledajte Viktorious AI' },
  nav: { demos: 'Demoi', trades: 'Sajtovi po delatnostima', how: 'Kako radimo', contact: 'Kontakt' },
  trades: { eyebrow: 'Sajtovi za majstore, servise i lokalne firme', heading: 'Izaberite svoju delatnost.', note: 'Firme, ocene i recenzije u primerima su izmišljene. Svaki sajt se otvara u novoj kartici.', showcase: 'Otvorite izlog' },
  productsHeading: 'Sistemi i asistenti.',
  form: {
    eyebrow: 'Vaša verzija demoa',
    heading: 'Recite mi šta vam se dopalo',
    note: 'Dovoljno je da navedete demo i ukratko opišete svoju firmu.',
    title: 'Upit za Viktorious Studio',
    fields: [
      'Ime i firma',
      'Imejl, i telefon ako želite da vas pozovem',
      'Čime se firma bavi',
      'Demo koji vam se dopao',
      'Šta bi kod vas trebalo da bude drugačije',
      'Sajt ili programi koje već koristite (nije obavezno)',
      'Kada biste želeli da počnete (nije obavezno)',
    ],
  },
};
export type StudioUi = typeof sr;

const en: StudioUi = {
  homeAria: 'Viktorious Studio, home',
  tagline: 'Demos of websites, systems and assistants that you can open and try yourself.',
  partOf: 'Viktorious Studio is part of',
  aiNote: 'AI assistants and automation:',
  more: { heading: 'Need more than a website?', text: 'When messages, quotes and bookings start taking up too much of your time, AI can take over part of that work.', link: 'See Viktorious AI' },
  nav: { demos: 'Demos', trades: 'Websites by trade', how: 'How it works', contact: 'Contact' },
  trades: { eyebrow: 'Websites for tradespeople, repair shops and local businesses', heading: 'Pick your line of business.', note: 'The businesses, ratings and reviews in the examples are made up. Each site opens in a new tab and is in Serbian.', showcase: 'Open the showcase' },
  productsHeading: 'Systems and assistants.',
  form: {
    eyebrow: 'Your version of a demo',
    heading: 'Tell me what you liked',
    note: 'Naming the demo and describing your company in a few words is enough.',
    title: 'Viktorious Studio enquiry',
    fields: [
      'Name and company',
      'Email, and phone if you want a call',
      'What the company does',
      'The demo you liked',
      'What should be different in your version',
      'The website or software you already use (optional)',
      'When you would like to start (optional)',
    ],
  },
};

export const studioUi: Record<Lang, StudioUi> = { sr, en, no: en };

// The only statistics this site may use. Approved by Ognjen in the project
// brief of 28 Dec 2026 and checked against the sources the same day.
// Do not add a figure here without his approval and a source.
import type { Lang } from '../../../src/i18n';

const survey = 'https://www.brightlocal.com/research/lcrs-ai-trust/';
const study = 'https://www.brightlocal.com/research/local-ai-visibility-study/';

const sr = [
  { figure: '45%', text: 'anketiranih potrošača u SAD koristilo je AI alate za preporuke lokalnih firmi u 2026. Godinu ranije bilo ih je 6%.', source: 'BrightLocal, anketa potrošača 2026.', href: survey },
  { figure: '42%', text: 'izvora koje je AI naveo u oko 200.000 lokalnih pretraga bili su sajtovi firmi.', source: 'BrightLocal, studija lokalnih AI pretraga 2026.', href: study },
  { figure: 'oko 29%', text: 'tih izvora bili su Google profili firmi.', source: 'BrightLocal, studija lokalnih AI pretraga 2026.', href: study },
  { figure: 'oko 4', text: 'firme ChatGPT u proseku pomene u jednom odgovoru.', source: 'BrightLocal, studija lokalnih AI pretraga 2026.', href: study },
];
const en: typeof sr = [
  { figure: '45%', text: 'of US consumers surveyed used AI tools for local business recommendations in 2026, up from 6% a year earlier.', source: 'BrightLocal, Local Consumer Review Survey 2026', href: survey },
  { figure: '42%', text: 'of the sources AI cited in about 200,000 local searches were business websites.', source: 'BrightLocal, Local AI Visibility Study 2026', href: study },
  { figure: 'about 29%', text: 'of those sources were Google Business Profiles.', source: 'BrightLocal, Local AI Visibility Study 2026', href: study },
  { figure: 'about 4', text: 'businesses is what ChatGPT names in an average answer.', source: 'BrightLocal, Local AI Visibility Study 2026', href: study },
];
export const factsFor = (lang: Lang) => (lang === 'sr' ? sr : en);

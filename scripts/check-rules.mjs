// Checks the source and the built site against the project's hard rules.
// Run: npm run build && npm run check:rules
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const banned = [
  [/milj(ø|o)pall/i, 'banned company name'],
  [/pallesentralen/i, 'banned company name'],
  [/zakazano/i, 'banned company name'],
  [/deltaplast/i, 'client must not be named'],
  [/\bnordi(c|cs|ja|sk)\b/i, 'say Scandinavia/Scandinavian, never Nordic'],
  [/viktorious[-_. ]*global/i, 'the company is Viktorious Group'],
  [/victorious/i, 'brand is spelled Viktorious, with a K'],
  [/\bpallets?\b|wood(en)? packaging/i, 'never offer pallets or wood packaging'],
  [/\badvis[eo]r/i, 'in M&A I am intermediary and coordinator, never adviser'],
  [/rådgiv|savetni|savjetni/i, 'never adviser (NO: rådgiver, SR: savetnik); say mellomledd og koordinator / posrednik i koordinator'],
  [/\bNorden\b|\bnordisk/i, 'say Skandinavia/skandinavisk, never Norden/nordisk'],
  [/(€|\bEUR\b|\bNOK\b|\bRSD\b|\bkr\b)\s?\d|\d\s?(€|EUR|NOK|RSD)\b|\d+\s?%|(US)?\$\s?\d/, 'no prices, fees or commission rates'],
];
const skip = new Set(['node_modules', '.git', '.astro', '.vercel']);
const exts = new Set(['.astro', '.md', '.mdx', '.ts', '.mjs', '.js', '.json', '.html', '.css', '.svg', '.txt', '.xml']);
const self = 'scripts/check-rules.mjs';

function* files(dir) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (exts.has(extname(p)) && p !== self && !p.endsWith('package-lock.json')) yield p;
  }
}

// In Norwegian and Serbian text the word is Skandinavia / Skandinavija.
banned.push([/Scandinav/, 'NO/SR text: write Skandinavia (NO) or Skandinavija (SR)', /pages[\\/](no|sr)[\\/]/]);

let problems = 0;
for (const f of files('.')) {
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const [re, why, only] of banned) {
      if (only && !only.test(f)) continue;
      if (/^((ai|studio|brend|us)[\\/])?dist/.test(f) && f.endsWith('.css')) continue;
      // Prices/percentages only matter in visible text, not in CSS or markup sizes.
      if (why.startsWith('no prices') && !(f.endsWith('.md') || f.endsWith('site.ts'))) continue;
      if (re.test(line)) {
        problems++;
        console.log(`${f}:${i + 1}  ${why}\n    ${line.trim().slice(0, 160)}`);
      }
    }
  });
}

// Page weight: each HTML page plus the CSS/JS/fonts it references, under 1 MB.
// A missing build counts as a problem, so the check cannot pass without looking at the pages.
for (const dist of ['dist', join('ai', 'dist'), join('studio', 'dist'), join('brend', 'dist'), join('us', 'dist')]) {
  if (!existsSync(dist)) {
    problems++;
    console.log(`No ${dist} yet. Run npm run build, npm run build:ai, npm run build:studio, npm run build:brend and npm run build:us first.`);
    continue;
  }
  for (const f of files(dist)) {
    if (!f.endsWith('.html')) continue;
    let total = statSync(f).size;
    const html = readFileSync(f, 'utf8');
    for (const m of html.matchAll(/(?:href|src)="(\/_astro\/[^"]+)"/g)) total += statSync(join(dist, m[1])).size;
    const kb = (total / 1024).toFixed(0);
    if (total > 1024 * 1024) { problems++; console.log(`${f}: ${kb} KB, over 1 MB`); }
    else console.log(`ok  ${f}  ${kb} KB (+ fonts on demand)`);
  }
}

if (problems) { console.log(`\n${problems} problem(s).`); process.exit(1); }
console.log('\nAll hard-rule checks passed.');

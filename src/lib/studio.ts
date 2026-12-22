import { getCollection } from 'astro:content';
import type { Lang } from '../i18n';

// Demos for Viktorious Studio in one language, in the order set in each file.
export async function demosFor(lang: Lang) {
  const all = await getCollection('studio', (d) => !d.data.draft);
  return all
    .sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id))
    .map((d) => ({
      id: d.id,
      title: d.data[lang].title,
      summary: d.data[lang].summary,
      // A demo only counts as live when it also has a link.
      live: d.data.status === 'live' && !!d.data.url,
      url: d.data.url || undefined,
      tags: d.data.tags.slice(0, 3),
      choices: d.data.choices.map((c) => ({ url: c.url, image: c.image, label: c[lang] })),
    }));
}
export type Demo = Awaited<ReturnType<typeof demosFor>>[number];

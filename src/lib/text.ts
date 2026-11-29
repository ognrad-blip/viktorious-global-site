// Escape plain text and highlight [placeholders], for strings that come from
// frontmatter or src/data/site.ts. Supports **bold** for short emphasis.
export function rich(text: string): string {
  const esc = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  const links: string[] = [];
  const withLinks = esc.replace(/\[([^\]\n]+)\]\((https?:\/\/[^)\s]+)\)/g, (_m, t, u) => {
    links.push(`<a class="underline decoration-line underline-offset-4 hover:decoration-fjord" href="${u}" rel="noopener">${t}</a>`);
    return `\u0000${links.length - 1}\u0000`;
  });
  return withLinks
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[[^\]\n]{1,200}\]/g, (m) => `<mark class="ph" title="Placeholder: to be supplied">${m}</mark>`)
    .replace(/\u0000(\d+)\u0000/g, (_m, i) => links[Number(i)]);
}

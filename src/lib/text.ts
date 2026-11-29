// Escape plain text and highlight [placeholders], for strings that come from
// frontmatter or src/data/site.ts. Supports **bold** for short emphasis.
export function rich(text: string): string {
  const esc = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return esc
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[[^\]\n]{1,80}\]/g, (m) => `<mark class="ph" title="Placeholder: to be supplied">${m}</mark>`);
}

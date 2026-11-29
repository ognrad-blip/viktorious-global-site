// Wraps any text like [X years] or [Legal name] in <mark class="ph"> so
// unfinished details stand out on the preview. Remove the brackets in the
// Markdown/data files once the real value is known.
const RE = /\[[^\]\n]{1,200}\]/g;

function split(value) {
  const out = [];
  let last = 0;
  for (const m of value.matchAll(RE)) {
    if (m.index > last) out.push({ type: 'text', value: value.slice(last, m.index) });
    out.push({
      type: 'element',
      tagName: 'mark',
      properties: { className: ['ph'], title: 'Placeholder: to be supplied' },
      children: [{ type: 'text', value: m[0] }],
    });
    last = m.index + m[0].length;
  }
  if (last === 0) return null;
  if (last < value.length) out.push({ type: 'text', value: value.slice(last) });
  return out;
}

function walk(node) {
  if (!node.children) return;
  const next = [];
  for (const child of node.children) {
    if (child.type === 'text') {
      const parts = split(child.value);
      if (parts) next.push(...parts);
      else next.push(child);
    } else {
      if (child.type === 'element' && (child.tagName === 'code' || child.tagName === 'pre')) {
        next.push(child);
        continue;
      }
      walk(child);
      next.push(child);
    }
  }
  node.children = next;
}

export function rehypePlaceholders() {
  return (tree) => walk(tree);
}

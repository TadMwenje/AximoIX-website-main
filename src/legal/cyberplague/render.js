// GENERATED — copied from the CyberPlague repo (src/legal/render.js). Edit it there, then re-copy, so the
// website and the in-app text never drift apart.
// Tiny inline formatter shared by the in-app legal view and the static page generator.
// Content is our own (src/legal/*.js), but everything is escaped before formatting anyway.
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inlineToHtml(text) {
  return escape(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const external = /^https?:/.test(href);
      return `<a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
    });
}

export function documentToHtml(doc) {
  const out = [];
  for (const block of doc.blocks) {
    const [type] = block;
    if (type === 'h2' || type === 'h3') out.push(`<${type} id="${block[1]}">${inlineToHtml(block[2])}</${type}>`);
    else if (type === 'p') out.push(`<p>${inlineToHtml(block[1])}</p>`);
    else if (type === 'ul') out.push(`<ul>${block[1].map((item) => `<li>${inlineToHtml(item)}</li>`).join('')}</ul>`);
  }
  return out.join('\n');
}

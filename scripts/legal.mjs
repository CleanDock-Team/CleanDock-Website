import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { marked, Renderer } = require('marked');
const repo = 'https://github.com/OneUI-Team/OneUI/blob/main/';
const documents = [
  { file: 'terms', title: 'Terms', description: 'The rules for using DesktopUI, its installers and updates.', github: 'Terms%20of%20Service.md', next: 'privacy', nextTitle: 'Privacy Policy' },
  { file: 'privacy', title: 'Privacy Policy', description: 'What DesktopUI does with your information, and the choices you have.', github: 'Privacy%20Policy.md', next: 'terms', nextTitle: 'Terms' }
];

function escape(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function destination(value) {
  try {
    if (value.startsWith('#')) return value;
    const name = decodeURIComponent(value.split('#')[0].split('/').at(-1)).toLowerCase().replace(/[\s_-]+/g, '');
    if (['privacypolicy.md', 'privacypolicy', 'privacy.md'].includes(name)) return 'privacy.html';
    if (['termsofservice.md', 'terms.md', 'termsofservice'].includes(name)) return 'terms.html';
    const url = new URL(value, repo);
    return ['https:', 'http:', 'mailto:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function legalMarkup(doc, article, effective, contents) {
  const toc = contents.map(({ id, label }, i) => `<a href="#${escape(id)}"${i === 0 ? ' class="active" aria-current="location"' : ''}>${escape(label)}</a>`).join('\n');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${escape(doc.description)}">
  <meta name="theme-color" content="#090b14">
  <title>${escape(doc.title)} — DesktopUI</title>
  <link rel="icon" href="assets/DesktopUI.svg" sizes="any">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="terms.css">
  <script src="app.js" defer></script>
  <script src="terms.js" defer></script>
</head>
<body>
<a class="skip" href="#document">Skip to content</a>
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="./"><img src="assets/DesktopUI.svg" alt="" width="36" height="36">DesktopUI</a>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
    <nav id="main-nav" class="main-nav" aria-label="Main navigation">
      <a href="./">Home</a>
      <a href="terms.html"${doc.file === 'terms' ? ' aria-current="page"' : ''}>Terms</a>
      <a href="privacy.html"${doc.file === 'privacy' ? ' aria-current="page"' : ''}>Privacy Policy</a>
      <a class="nav-download" href="./#download">Get DesktopUI <span aria-hidden="true"><i class="flow-icon icon-arrow-down" aria-hidden="true"></i></span></a>
    </nav>
  </div>
</header>
<main>
  <section class="legal-hero">
    <div class="legal-eyebrow">DESKTOPUI / LEGAL</div>
    <h1>${escape(doc.title)}</h1>
    <p>${escape(doc.description)}</p>
    <div class="legal-meta">
      <span class="legal-pill">Effective ${escape(effective)}</span>
      <a class="legal-pill" href="${repo + doc.github}">View on GitHub <span aria-hidden="true"><i class="flow-icon icon-arrow-up-right-from-square" aria-hidden="true"></i></span></a>
    </div>
  </section>
  <div class="legal-layout">
    <aside class="toc">
      <details id="toc-panel" open>
        <summary>On this page</summary>
        <nav id="toc-links" aria-label="On this page">
          ${toc}
        </nav>
      </details>
    </aside>
    <div class="legal-content">
      <article id="document" class="legal-card prose" aria-label="${escape(doc.title)}">
        ${article}
      </article>
      <a class="next-doc" href="${doc.next}.html"><div><span>Read next</span><strong>${escape(doc.nextTitle)}</strong></div><span aria-hidden="true"><i class="flow-icon icon-arrow-right" aria-hidden="true"></i></span></a>
    </div>
  </div>
</main>
<footer class="site-footer"><div class="footer-inner">
  <a class="brand" href="./"><img src="assets/DesktopUI.svg" alt="" width="32" height="32">DesktopUI</a>
  <nav aria-label="Footer navigation"><a href="https://github.com/OneUI-Team/OneUI">GitHub <i class="flow-icon icon-arrow-up-right-from-square" aria-hidden="true"></i></a><a href="https://github.com/OneUI-Team/OneUI/issues">Support <i class="flow-icon icon-arrow-up-right-from-square" aria-hidden="true"></i></a><a href="terms.html">Terms</a><a href="privacy.html">Privacy Policy</a></nav>
  <span>Designed for Windows.</span>
</div></footer>
</body>
</html>
`;
}

export async function generateLegal(directory = 'public') {
  for (const doc of documents) {
    let markdown = await readFile(join(directory, 'legal', doc.file + '.md'), 'utf8');
    markdown = markdown.replace(/^#\s+[^\r\n]+\r?\n\s*/, '');
    const match = markdown.match(/^\*\*(?:effective date|date effective):\s*(.+?)\*\*\s*/i);
    if (!match) throw new Error('Missing effective date in ' + doc.file);
    markdown = markdown.slice(match[0].length);
    const contents = [];
    const used = new Map();
    const renderer = new Renderer();
    renderer.heading = function ({ depth, text, tokens }) {
      const label = text.replace(/\*\*/g, '');
      const base = label.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s+/g, '-').replace(/^-|-$/g, '') || 'section';
      const count = used.get(base) || 0;
      used.set(base, count + 1);
      const id = count ? base + '-' + count : base;
      if (depth === 2) contents.push({ id, label });
      return `<h${depth} id="${escape(id)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    };
    renderer.link = function ({ href, title, tokens }) {
      const label = this.parser.parseInline(tokens);
      const url = destination(href);
      return url ? `<a href="${escape(url)}"${title ? ' title="' + escape(title) + '"' : ''}>${label}</a>` : label;
    };
    renderer.html = ({ text }) => escape(text);
    const html = marked.parse(markdown, { renderer, gfm: true });
    if (!contents.length) throw new Error('Missing sections in ' + doc.file);
    await writeFile(join(directory, doc.file + '.html'), legalMarkup(doc, html, match[1], contents));
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await generateLegal(process.argv[2] || 'public');
}

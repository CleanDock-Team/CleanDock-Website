import { marked } from './vendor/marked.js';
import DOMPurify from './vendor/purify.js';

const filename = document.body.dataset.document || 'Terms of Service.md';
const source = 'https://raw.githubusercontent.com/CleanDock-Org/CleanDock/main/' + encodeURIComponent(filename);
const repository = 'https://github.com/CleanDock-Org/CleanDock/blob/main/';
const article = document.querySelector('#terms');
const status = document.querySelector('#status');
const retry = document.querySelector('#retry');

async function loadTerms() {
  retry.hidden = true;
  article.setAttribute('aria-busy', 'true');
  status.hidden = false;
  status.textContent = 'Loading the current document from GitHub…';
  try {
    const response = await fetch(source, { cache: 'no-store', signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('GitHub returned ' + response.status);
    const markdown = await response.text();
    if (!markdown.trim()) throw new Error('The terms file is empty');
    article.innerHTML = DOMPurify.sanitize(marked.parse(markdown, { gfm: true }), { USE_PROFILES: { html: true } });
    // Resolve repository-relative references against the source, not this site.
    article.querySelectorAll('a[href], img[src]').forEach(element => {
      const attribute = element.tagName === 'IMG' ? 'src' : 'href';
      const value = element.getAttribute(attribute);
      if (!value || value.startsWith('#')) return;
      const url = new URL(value, attribute === 'src' ? source : repository);
      if (['http:', 'https:', 'mailto:'].includes(url.protocol)) element.setAttribute(attribute, url.href);
      else element.removeAttribute(attribute);
    });
    // GitHub-style heading anchors support links within the document.
    const used = new Map();
    article.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(heading => {
      const base = heading.textContent.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
      const count = used.get(base) || 0;
      heading.id = base + (count ? '-' + count : '');
      used.set(base, count + 1);
    });
    status.hidden = true;
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  } catch {
    status.textContent = 'The latest document could not be loaded. Try again or use “View original on GitHub” above.';
    retry.hidden = false;
  } finally {
    article.setAttribute('aria-busy', 'false');
  }
}
retry.addEventListener('click', loadTerms);
loadTerms();

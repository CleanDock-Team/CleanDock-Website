import { marked } from './vendor/marked.js';
import DOMPurify from './vendor/purify.js';

const filename = document.body.dataset.document;
const source = new URL('legal/' + filename, import.meta.url).href;
const repository = 'https://github.com/OneUI-Team/OneUI/blob/main/';
const article = document.querySelector('#document');
const status = document.querySelector('#status');
const retry = document.querySelector('#retry');
const effective = document.querySelector('#effective');
const toc = document.querySelector('#toc');
const tocPanel = document.querySelector('#toc-panel');
const tocLinks = document.querySelector('#toc-links');
const narrow = matchMedia('(max-width: 860px)');
let headings = [];

function localPage(value) {
  const name = decodeURIComponent(value.split('#')[0].split('/').pop()).toLowerCase().replace(/[\s_-]+/g, '');
  if (name === 'privacypolicy.md' || name === 'privacypolicy') return 'privacy.html';
  if (name === 'termsofservice.md' || name === 'terms') return 'terms.html';
  return null;
}

function fixLinks() {
  article.querySelectorAll('a[href], img[src]').forEach(element => {
    const attribute = element.tagName === 'IMG' ? 'src' : 'href';
    const value = element.getAttribute(attribute);
    if (!value || value.startsWith('#')) return;
    const page = attribute === 'href' ? localPage(value) : null;
    if (page) {
      element.setAttribute('href', page);
      return;
    }
    const url = new URL(value, repository);
    if (['http:', 'https:', 'mailto:'].includes(url.protocol)) element.setAttribute(attribute, url.href);
    else element.removeAttribute(attribute);
  });
}

function tidyHeader() {
  article.querySelector('h1')?.remove();
  const first = article.querySelector('p');
  const match = first?.textContent.trim().match(/^(?:date effective|effective date):\s*(.+)$/i);
  if (match) {
    effective.textContent = 'Effective ' + match[1];
    effective.hidden = false;
    first.remove();
  }
}

function buildContents() {
  const used = new Map();
  article.querySelectorAll('h2,h3,h4,h5,h6').forEach(heading => {
    const base = heading.textContent.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
    const count = used.get(base) || 0;
    heading.id = base + (count ? '-' + count : '');
    used.set(base, count + 1);
  });
  headings = [...article.querySelectorAll('h2')];
  tocLinks.replaceChildren(...headings.map(heading => {
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.textContent;
    link.addEventListener('click', () => {
      if (narrow.matches) tocPanel.open = false;
    });
    return link;
  }));
  toc.hidden = headings.length === 0;
  highlight();
}

function highlight() {
  if (!headings.length) return;
  let current = headings.filter(heading => heading.getBoundingClientRect().top < 140).pop() || headings[0];
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = headings[headings.length - 1];
  tocLinks.querySelectorAll('a').forEach(link => link.classList.toggle('active', link.hash === '#' + current.id));
}

async function load() {
  retry.hidden = true;
  article.setAttribute('aria-busy', 'true');
  status.hidden = false;
  status.textContent = 'Loading the latest version…';
  try {
    const response = await fetch(source, { cache: 'no-store', signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('Request returned ' + response.status);
    const markdown = await response.text();
    if (!markdown.trim()) throw new Error('The document is empty');
    article.innerHTML = DOMPurify.sanitize(marked.parse(markdown, { gfm: true }), { USE_PROFILES: { html: true } });
    fixLinks();
    tidyHeader();
    buildContents();
    status.hidden = true;
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  } catch {
    status.textContent = 'This document could not be loaded. Please try again.';
    retry.hidden = false;
  } finally {
    article.setAttribute('aria-busy', 'false');
  }
}

tocPanel.open = !narrow.matches;
narrow.addEventListener('change', () => { tocPanel.open = !narrow.matches; });
addEventListener('scroll', highlight, { passive: true });
retry.addEventListener('click', load);
load();

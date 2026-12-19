import { cp, mkdir } from 'node:fs/promises';
await mkdir('public/vendor', { recursive: true });
for (const [source, target] of [
  ['marked/lib/marked.esm.js', 'marked.js'],
  ['dompurify/dist/purify.es.mjs', 'purify.js'],
  ['github-markdown-css/github-markdown-dark.css', 'markdown.css'],
  ['marked/LICENSE', 'marked-LICENSE'],
  ['dompurify/LICENSE', 'dompurify-LICENSE'],
  ['github-markdown-css/license', 'markdown-LICENSE']
]) await cp('node_modules/' + source, 'public/vendor/' + target);

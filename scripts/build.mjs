import { cp, mkdir, rm } from 'node:fs/promises';
import { generateLegal } from './legal.mjs';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true, filter: source => !source.replaceAll('\\', '/').split('/').includes('vendor') });
await generateLegal('dist');

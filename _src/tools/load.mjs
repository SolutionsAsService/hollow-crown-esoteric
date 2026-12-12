import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const loadContent = () => JSON.parse(readFileSync(join(ROOT, 'site/content/act1.json'), 'utf8'));
export const loadChars = () => JSON.parse(readFileSync(join(ROOT, 'site/content/characters.json'), 'utf8'));

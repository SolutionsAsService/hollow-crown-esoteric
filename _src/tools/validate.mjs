#!/usr/bin/env node
// node _src/tools/validate.mjs : narrative validation, exit 1 on any error.
import { validate } from '../../site/js/engine/validate.js';
import { loadContent, loadChars } from './load.mjs';
const r = validate(loadContent(), loadChars());
r.warnings.forEach((w) => console.log('warn  ' + w));
r.errors.forEach((e) => console.log('ERROR ' + e));
console.log(JSON.stringify(r.stats), r.errors.length ? 'FAILED' : 'narrative valid');
process.exit(r.errors.length ? 1 : 0);

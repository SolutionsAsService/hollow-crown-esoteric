#!/usr/bin/env node
// node _src/tools/check_hosting.mjs : the Shadw and Vercel files exist and agree (there is no build step on the host, so this is the build check).
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './load.mjs';
const bad = [], rd = (p) => readFileSync(join(ROOT, p), 'utf8'), has = (p) => existsSync(join(ROOT, p));
for (const f of ['vercel.json', 'site/vercel.json', 'fluid.json', 'index.html', '.vercelignore', 'site/index.html', 'site/og.png', 'site/favicon.svg']) if (!has(f)) bad.push('missing ' + f);
if (!bad.length) {
  const v = JSON.parse(rd('vercel.json')), w = JSON.parse(rd('site/vercel.json')), fl = JSON.parse(rd('fluid.json'));
  if (v.framework !== null || v.installCommand !== '' || v.buildCommand !== '') bad.push('vercel.json: framework null and empty install/build commands');
  if (v.outputDirectory !== 'site' || w.outputDirectory !== '.') bad.push('outputDirectory must be "site" at the root and "." inside it');
  if (!v.cleanUrls || !v.fluid || !w.cleanUrls || !w.fluid) bad.push('cleanUrls and fluid must be true in both vercel.json files');
  if (fl.project !== 'hollow-crown-esoteric') bad.push('fluid.json project must be hollow-crown-esoteric');
  if (fl.static_dir !== 'site') bad.push('fluid.json static_dir must be site');
  if (JSON.stringify(fl.routes) !== JSON.stringify([{ pattern: '/', target: 'static' }])) bad.push('fluid.json routes must be exactly [{pattern:"/",target:"static"}]');
  const ig = rd('.vercelignore').split(/\s+/).filter(Boolean);
  if (!ig.includes('/_src/')) bad.push('.vercelignore must hold /_src/ (root-anchored)');
  if (ig.some((l) => l === '_src/')) bad.push('.vercelignore has an unanchored _src/');
  if (!/url=site\//.test(rd('index.html'))) bad.push('root index.html must redirect to site/');
  if (!rd('site/index.html').includes('content="https://hollow-crown-esoteric.shadw.app/og.png"')) bad.push('og:image must be absolute on the shadw.app address');
}
console.log(bad.length ? 'HOSTING CHECK FAILED\n - ' + bad.join('\n - ') : 'hosting check passed');
process.exit(bad.length ? 1 : 0);

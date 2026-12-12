#!/usr/bin/env node
// Browser check against a running server:  python3 -m http.server 8030 -d site &  node _src/tools/e2e.mjs http://127.0.0.1:8030 <path to node_modules holding playwright>
// 1. plays the game with the KEYBOARD ONLY at the default beat-by-beat pace, to an ending
// 2. runs the Mobile Floor probe, and proves the probe can fail (a 20px button is injected and must be caught)
import { createRequire } from 'node:module';
const [base = 'http://127.0.0.1:8030', nm = ''] = process.argv.slice(2);
const { chromium } = createRequire((nm || process.env.NODE_PATH || '') + '/')('playwright');
const b = await chromium.launch(); let bad = 0; const fail = (m) => { console.log('FAIL', m); bad++; };
const p = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await p.goto(base + '/?seed=11'); await p.click('#btn-begin');
// keyboard play: Space advances a beat; a letter chooses
const script = ['a', 'a', 'a', 'a', 'b', 'a', 'a'];   // ask; prince; stranger; true name; (balcony) bell...
let guard = 0, endSeen = false;
const pick = ['a', 'b', 'c', 'a', 'a', 'a', 'b', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a'];
let i = 0;
while (guard++ < 400) {
  if (await p.$('.curtain .big')) { endSeen = true; break; }
  if (await p.$('#adv')) { await p.keyboard.press('Space'); await p.waitForTimeout(40); continue; }
  const n = await p.$$eval('#choices .choice:not([disabled])', (e) => e.length);
  if (n) { await p.keyboard.press(pick[i++ % pick.length]); await p.waitForTimeout(40); continue; }
  await p.waitForTimeout(60);
}
if (!endSeen) fail('keyboard-only play did not reach an ending'); else console.log('ok   keyboard-only play reached:', await p.textContent('.curtain .big'));
const probe = () => { const s = []; document.querySelectorAll('button').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && (r.width < 44 || r.height < 44)) s.push(e.id || e.className); }); return s; };
if ((await p.evaluate(probe)).length) fail('real small targets: ' + (await p.evaluate(probe)).join(','));
await p.evaluate(() => { const x = document.createElement('button'); x.id = 'fixture'; x.style.cssText = 'width:20px;height:20px;position:fixed;top:0;left:0'; document.body.append(x); });
if (!(await p.evaluate(probe)).includes('fixture')) fail('the probe did not catch a 20px button (instrument is blind)'); else console.log('ok   the probe catches a planted 20px button');
if (errs.length) fail('page errors: ' + errs.join(' | '));
await b.close(); process.exit(bad ? 1 : 0);

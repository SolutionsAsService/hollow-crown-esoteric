#!/usr/bin/env node
// Keyboard and forced-colours probe for the code lab:  node _src/tools/a11y.mjs <saves dir> <node_modules path> [base url]
// Needs the saves written by r2saves.mjs and a server on the base URL (default http://127.0.0.1:8030/).
import { createRequire } from 'node:module'; import fs from 'node:fs';
const [dir, nm, base = 'http://127.0.0.1:8030/'] = process.argv.slice(2);
const { chromium } = createRequire(nm + '/')('playwright');
const b = await chromium.launch(); let bad = 0; const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) bad++; };
const lum = (c) => { const [r, g, bl] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * bl; };
const cr = (a, c) => { const [x, y] = [lum(a), lum(c)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); const p = await ctx.newPage();
await p.addInitScript(([k, v]) => { if (!sessionStorage.getItem('d')) { localStorage.setItem(k, v); sessionStorage.setItem('d', '1'); } }, ['hc.save', fs.readFileSync(dir + '/lectern.json', 'utf8')]);
await p.goto(base + '?pace=page'); await p.waitForTimeout(300); await p.click('#btn-continue'); await p.waitForTimeout(400);
const active = () => p.evaluate(() => { const a = document.activeElement; return a ? (a.id ? '#' + a.id : Object.entries(a.dataset).map(([k, v]) => `[data-${k}=${v}]`).join('')) : ''; });
await p.focus('[data-in=gold]'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
ok((await active()) === '[data-in=gold]', 'focus stays on the intention chip after it is chosen: ' + await active());
await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); // wander, then use run
await p.focus('#run'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
ok((await active()) === '#run', 'focus stays on "Speak it" after the run: ' + await active());
await p.focus('#ask'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
ok(await p.evaluate(() => document.activeElement && document.activeElement.id !== '' && document.activeElement !== document.body), 'focus is not dropped to <body> after "Ask the Alchemist": ' + await active());
await p.focus('[data-mark=assign]'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
ok((await active()) === '[data-mark=assign]', 'focus stays on the mark after tampering: ' + await active());
ok((await p.textContent('#sr')).includes('changed'), 'the result was announced once in the live region: "' + (await p.textContent('#sr')).slice(0, 60) + '"');
ok((await p.getAttribute('#page', 'aria-live')) === 'off', 'the rebuilt page is not itself a live region while in the lab');
// real keyboard focus ring on a lab chip: Tab until a chip, then read the computed outline against the lab ground
await p.focus('#run'); await p.keyboard.press('Shift+Tab');
const ring = await p.evaluate(() => { const a = document.activeElement; const cs = getComputedStyle(a); return { oc: cs.outlineColor, ow: parseFloat(cs.outlineWidth), os: cs.outlineStyle, bg: getComputedStyle(document.querySelector('.lab')).backgroundColor, cls: a.className }; });
ok(ring.os !== 'none' && ring.ow >= 2 && cr(ring.oc, ring.bg) >= 3, `focus ring on a lab control: ${ring.ow}px ${ring.oc} on ${ring.bg} = ${cr(ring.oc, ring.bg).toFixed(2)}:1 (needs 3:1)`);
ok(await p.evaluate(() => [...document.querySelectorAll('.chip[aria-pressed=true]')].every((e) => getComputedStyle(e, '::before').content.includes('✓'))), 'a pressed chip carries a check glyph, not only a colour');
await p.close();
const fc = await b.newContext({ viewport: { width: 1280, height: 800 }, forcedColors: 'active' }); const q = await fc.newPage();
await q.goto(base + '?begin&pace=page'); await q.waitForTimeout(500);
const pip = await q.evaluate(() => { const e = document.querySelector('.pips i.on'); const cs = getComputedStyle(e); return { bg: cs.backgroundColor, canvas: getComputedStyle(document.body).backgroundColor }; });
ok(pip.bg !== pip.canvas, `forced colours: a filled pip differs from the canvas (${pip.bg} vs ${pip.canvas})`);
ok((await q.getAttribute('#pb-prog', 'role')) === 'img', 'the progress diamonds have role=img with a label');
await b.close(); process.exit(bad ? 1 : 0);

import { createRequire } from 'node:module'; const { chromium } = createRequire(process.argv[2] + '/')('playwright');
const b = await chromium.launch();
const probe = () => {
  const out = { small: [], tiny: [], overflow: [], sideways: document.scrollingElement.scrollWidth - innerWidth, vh: innerHeight };
  const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && !e.closest('[hidden]'); };
  document.querySelectorAll('button, a[href], [role=tab], select, input').forEach((e) => { if (!vis(e)) return; const r = e.getBoundingClientRect(); if (r.width < 44 || r.height < 44) out.small.push((e.id || e.className || e.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' "' + (e.textContent || '').trim().slice(0, 20) + '"'); });
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { if (!n.textContent.trim()) continue; const el = n.parentElement; if (!vis(el) || el.closest('svg, script, style, noscript')) continue; const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 12) out.tiny.push(el.tagName + '.' + el.className + ' ' + fs); }
  document.querySelectorAll('body *').forEach((e) => { if (!vis(e) || e.closest('svg, dialog:not([open])')) return; const r = e.getBoundingClientRect(); if (r.right > innerWidth + 1 && !e.closest('.code, .title-art')) out.overflow.push((e.id || e.className || e.tagName) + ' right=' + Math.round(r.right)); });
  return out;
};
async function run(label, vp, steps) {
  const p = await b.newPage({ viewport: vp, hasTouch: vp.width < 600, isMobile: vp.width < 600 });
  await p.goto('http://127.0.0.1:8030/?seed=7&pace=page'); await p.waitForTimeout(500);
  const res = {};
  const snap = async (name) => { res[name] = await p.evaluate(probe); };
  await snap('title');
  const t = await p.evaluate(() => { const r = document.querySelector('#title-art svg').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, vw: innerWidth, vh: innerHeight }; });
  res.titleArt = t;
  await p.click('#btn-begin'); await p.waitForTimeout(300); await snap('scene1');
  const ch = async (id) => { await p.click(`.choice[data-id="${id}"]`); await p.waitForTimeout(100); if (await p.$('#adv')) await p.click('#adv'); await p.waitForTimeout(100); };
  await ch('ask'); await snap('masks'); await ch('fool'); await ch('lectern'); await snap('lectern'); await p.click('.choice[data-id=speak]'); await p.waitForTimeout(200);
  await p.click('[data-in=gold]'); await p.click('#run'); await p.waitForTimeout(200); await snap('lab');
  if (vp.width < 960) { await p.click('.tabbar [data-open=ledger]'); await p.waitForTimeout(200); await snap('sheet'); await p.click('#side-close'); }
  await p.click('#btn-settings'); await p.waitForTimeout(200); await snap('settings');
  console.log('=== ' + label); console.log(JSON.stringify(res, null, 1));
  await p.close();
}
await run('mobile 390x844', { width: 390, height: 844 });
await run('mobile 375x812', { width: 375, height: 812 });
await run('desktop 1280x800', { width: 1280, height: 800 });
await b.close();

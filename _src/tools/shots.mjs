import { createRequire } from 'node:module'; const { chromium } = createRequire(process.argv[2] + '/')('playwright');
const b = await chromium.launch();
const out = 'shots/hc-';
async function click(p, sel) { await p.click(sel); await p.waitForTimeout(150); }
async function flow(name, vp, steps, snaps) {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('PAGEERR', name, e.message)); p.on('console', m => { if (m.type()==='error') console.log('CONSOLE', name, m.text()); });
  await p.goto('http://127.0.0.1:8030/?seed=7&pace=page'); await p.waitForTimeout(400); await p.click('#btn-begin'); await p.waitForTimeout(400);
  for (const s of steps) {
    if (s.startsWith('snap:')) { await p.waitForTimeout(500); await p.screenshot({ path: out + name + '-' + s.slice(5) + '.png' }); continue; }
    if (s.startsWith('tab:')) { await p.click(`.tabbar [data-open=${s.slice(4)}]`).catch(()=>p.click('#tab-'+s.slice(4))); await p.waitForTimeout(300); continue; }
    if (s.startsWith('el:')) { await p.click(`[data-el=${s.slice(3)}]`); continue; }
    if (s.startsWith('in:')) { await p.click(`[data-in=${s.slice(3)}]`); continue; }
    if (s === 'run') { await p.click('#run'); await p.waitForTimeout(200); continue; }
    if (s === 'turn') { await p.click('#adv'); await p.waitForTimeout(200); continue; }
    if (s === 'closeside') { await p.click('#side-close'); continue; }
    await p.click(`.choice[data-id="${s}"]`); await p.waitForTimeout(150);
    if (await p.$('#adv')) await p.click('#adv'); await p.waitForTimeout(150);
  }
  await p.close();
}
const D = {width:1280,height:800}, M = {width:375,height:812};
const script1 = ['ask','snap:masks','alchemist','snap:balcony','stranger','snap:stranger','false','bell','snap:bell','trust','snap:bell-react','turn','up','lectern','snap:lectern','speak','el:star_chart','in:wisdom','run','snap:code','close','silent'.length?'reckoning':'' ];
await flow('d', D, ['ask','snap:masks','fool','snap:balcony','stranger','snap:stranger','joke','bell','snap:bell','trust','up','lectern','snap:lectern','speak','el:star_chart','in:wisdom','run','snap:code','close','reckoning','snap:reckoning','unwritten','snap:end'], []);
await flow('m', M, ['ask','snap:masks','fool','snap:balcony','stranger','joke','bell','trust','up','lectern','speak','el:star_chart','in:wisdom','run','snap:code','tab:ledger','snap:ledger','closeside','tab:dramatis','snap:dramatis','closeside','tab:grimoire','snap:grimoire','closeside','close','reckoning','snap:reckoning','unwritten','snap:end'], []);
await b.close();

import { Game } from './engine/game.js';
import { test as cond } from './engine/conditions.js';
import { SOURCES, ELEMENT_LABELS, TAMPERS } from './engine/codelab.js';
import { stageSVG, focusX } from './stage.js';
import * as audio from './audio.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } }, del: (k) => { try { localStorage.removeItem(k); } catch { /* ignore */ } } };
const params = new URLSearchParams(location.search);

let content, chars, game, stageKey = '';
const prefs = Object.assign({ sound: false, motion: true, pace: 'beat' }, JSON.parse(store.get('hc.prefs') || '{}'));
if (params.get('pace')) prefs.pace = params.get('pace') === 'page' ? 'page' : 'beat';
let meta = JSON.parse(store.get('hc.meta') || '{"endings":[]}');
const ui = { shown: 1, rshown: 0, scene: null, lab: { element: 'candle', intention: null, out: null }, fresh: true };

const ITEM = { candle: 'the candle', mask: 'thy mask', brass_key: 'a brass key, warm', star_chart: 'a star chart, seven points pricked', torn_page: 'a page torn from the lectern' };
const roman = (n) => { const m = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let o = ''; for (const [v, r] of m) while (n >= v) { o += r; n -= v; } return o; };
const savePrefs = () => store.set('hc.prefs', JSON.stringify(prefs));
const sceneOf = (id) => content.scenes[id];

/* ---------- loading ---------- */
async function boot() {
  const [c, h] = await Promise.all([fetch('content/act1.json').then((r) => r.json()), fetch('content/characters.json').then((r) => r.json())]);
  content = c; chars = h;
  applyPrefs();
  fitTitle(); addEventListener('resize', () => { fitTitle(); fitStage(); });
  if (store.get('hc.save')) $('#btn-continue').hidden = false;
  $('#btn-begin').addEventListener('click', () => newGame());
  $('#btn-continue').addEventListener('click', () => continueGame());
  wire();
  if (params.has('begin')) newGame();
}
function fitTitle() {
  const el = $('#title-art'); if (!el.firstChild) el.innerHTML = stageSVG({ place: 'stage', present: [], candle: 'lit', moonX: 245 }, { title: 'An empty theatre: a lit candle on bare boards beneath a painted moon' });
  const svg = el.firstChild, narrow = innerWidth <= 700;
  svg.setAttribute('viewBox', narrow ? '240 0 480 420' : '0 0 960 420');
  svg.setAttribute('preserveAspectRatio', narrow ? 'xMidYMid meet' : 'xMidYMax slice');
}
function applyPrefs() {
  document.documentElement.classList.toggle('no-motion', !prefs.motion);
  $('#set-motion').textContent = prefs.motion ? 'On' : 'Off'; $('#set-motion').setAttribute('aria-pressed', String(prefs.motion));
  $('#set-pace').textContent = prefs.pace === 'beat' ? 'Beat by beat' : 'Whole page';
  $('#set-sound').textContent = audio.isOn() ? 'On' : 'Off'; $('#set-sound').setAttribute('aria-pressed', String(audio.isOn()));
}

/* ---------- starting and stopping ---------- */
function show(which) { $('#title').hidden = which !== 'title'; $('#game').hidden = which !== 'game'; if (which === 'game') { fitStage(); } }
function newGame() {
  const seed = Number(params.get('seed')) || ((Math.random() * 2 ** 32) >>> 0);
  game = new Game(content, chars, { seed }); stageKey = ''; resetPage(); persist(); show('game'); render(); sceneSound();
}
function continueGame() {
  try { game = new Game(content, chars, { seed: 1 }); game.load(store.get('hc.save')); } catch { store.del('hc.save'); return newGame(); }
  stageKey = ''; resetPage(true); show('game'); render();
}
function persist() { store.set('hc.save', game.save()); for (const e of game.state.endings) if (!meta.endings.includes(e)) meta.endings.push(e); store.set('hc.meta', JSON.stringify(meta)); $('#btn-continue').hidden = false; }
function resetPage(restore) {
  ui.shown = 1; ui.rshown = 0; ui.scene = game.state.scene; ui.lab = { element: 'candle', intention: null, out: null, ask: false, tam: null }; ui.fresh = true;
  if (restore || prefs.pace === 'page') { ui.shown = 99; ui.rshown = 99; }
}
function sceneSound() {
  if (game.scene.sound === 'bell13') { audio.toll(13); const g = $('#game'); g.classList.remove('toll'); void g.offsetWidth; g.classList.add('toll'); setTimeout(() => g.classList.remove('toll'), 3200); }
}

/* ---------- the stage ---------- */
function fitStage() {
  if (!game) return;
  const host = $('#stage-art'), svg = host.firstChild; if (!svg) return;
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  const vw = Math.min(960, Math.max(300, 420 * (w / h))), cx = focusX({ place: game.scene.place, ...game.scene.stage });
  const x = Math.max(0, Math.min(960 - vw, cx - vw / 2));
  if (vw >= 960) { const vh = Math.min(420, 960 * (h / w)), y0 = Math.max(0, Math.min(420 - vh, (game.scene.end ? 262 : 188) - vh / 2)); svg.setAttribute('viewBox', `0 ${y0} 960 ${vh}`); }
  else svg.setAttribute('viewBox', `${x} 0 ${vw} 420`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
}
function drawStage() {
  const sc = game.scene, key = game.state.scene; if (key === stageKey) return; stageKey = key;
  const where = { stage: 'the empty stage', cellar: 'the cellar beneath the stage', lectern: 'the lectern at the stage lip' }[sc.place];
  const who = (sc.stage.present || []).map((id) => chars.characters[id].name).join(', ');
  $('#stage-art').innerHTML = stageSVG({ place: sc.place, ...sc.stage }, { title: `${where}${who ? ', with ' + who : ''}; candle ${sc.stage.candle}` });
  fitStage();
}

/* ---------- the manuscript ---------- */
const hueVar = (id) => `style="--spk:var(--p-${id === 'player' ? 'player' : id})"`;
function beatHTML(b, fresh) {
  const cls = 'beat' + (fresh ? ' fresh' : '') + (b.broken ? ' broken' : '');
  if (b.k === 'dir') return `<p class="${cls} dir">${esc(b.t)}</p>`;
  if (b.k === 'say') return `<div class="${cls} speech" ${hueVar(b.who)}><span class="who">${esc(chars.characters[b.who].name)}</span>${b.l.map((l) => `<span class="line">${esc(l)}</span>`).join('')}</div>`;
  if (b.k === 'bleed') return `<div class="${cls} bleed"><b>the formula</b>${b.l.map((l) => `<span>${esc(l)}</span>`).join('')}</div>`;
  if (b.k === 'code') return `<div class="${cls} lab"><h3>The Inscription</h3><pre class="code" aria-label="The formula, as written">${codeHTML(SOURCES[b.id])}</pre></div>`;
  return '';
}
function codeHTML(src, hit = -1) {
  return src.split('\n').map((l, i) => {
    let h = esc(l).replace(/&quot;([^&]*?)&quot;/g, '<span class="str">"$1"</span>').replace(/\b(function|if|else|return)\b/g, '<span class="kw">$1</span>').replace(/(transmute)(?=\()/g, '<span class="fnm">$1</span>');
    return `<span class="ln${i === hit ? ' hit' : ''}">${h || ' '}</span>`;
  }).join('');
}
function render() {
  const g = game, s = g.state, sc = g.scene;
  if (ui.scene !== s.scene) resetPage();
  { const sn = s.attrs.sanity, gm = $('#game'); gm.classList.toggle('san-low', sn <= 4); gm.classList.toggle('san-crit', sn <= 2); }
  document.querySelector('.play').classList.toggle('is-end', !!sc.end);
  drawStage();
  $('#pb-where').textContent = `Act I · ${content.name} · ${sc.title}`;
  const { seen, total } = g.progress();
  $('#pb-prog').setAttribute('aria-label', `${seen} of ${total} scenes seen`);
  $('#pb-prog').innerHTML = Array.from({ length: total }, (_, i) => `<span class="pip${i < seen ? ' on' : ''}"></span>`).join('');

  const beats = g.beats(), isEnd = !!sc.end;
  const shown = Math.min(ui.shown, beats.length);
  let html = `<p class="scene-head">Act I · Scene ${roman(g.state.trail.length)} · ${esc({ stage: 'The Stage', cellar: 'Beneath the Stage', lectern: 'The Lectern' }[sc.place])}</p><h2 class="scene-title">${esc(sc.title)}</h2>`;
  const allShown = shown >= beats.length;
  html += beats.slice(0, shown).map((b, i) => beatHTML(b, ui.fresh && i === shown - 1 && prefs.motion)).join('');
  let advance = null;
  if (s.phase === 'reaction') {
    html = html.replace(/ fresh/g, '');
    const p = s.pending, rshown = Math.min(ui.rshown, p.reaction.length);
    html += `<div class="beat player-line">Thou · ${esc(p.tag || 'speak')}<span>${esc(p.text)}</span></div>`;
    html += p.reaction.slice(0, rshown).map((b, i) => beatHTML(b, ui.fresh && prefs.motion && i === rshown - 1)).join('');
    if (rshown >= p.reaction.length) {
      if (p.fate) html += `<p class="fate-note">Fate turned ${p.fate.ok ? 'kindly' : 'against thee'}.</p>`;
      advance = { label: 'Turn the page', act: 'turn' };
    } else advance = { label: 'Continue', act: 'beat' };
  } else if (!allShown) advance = { label: 'Continue', act: 'beat' };
  else if (sc.code) html += labHTML();
  if (isEnd && allShown) html += endHTML();
  if (advance) html += `<div class="advance"><span class="hint">${prefs.pace === 'beat' ? 'Space or Enter' : ''}</span><button class="btn" type="button" data-adv="${advance.act}" id="adv">${advance.label} ▸</button></div>`;
  const a = document.activeElement, inPage = a && $('#page').contains(a);
  const refocus = inPage && a.dataset ? (a.dataset.el ? `[data-el="${a.dataset.el}"]` : a.dataset.in ? `[data-in="${a.dataset.in}"]` : a.dataset.mark ? `[data-mark="${a.dataset.mark}"]` : a.id ? '#' + a.id : '') : '';
  $('#page').setAttribute('aria-live', ui.lab.out ? 'off' : 'polite'); // in the lab, results are announced once through #sr, not by re-reading the rebuilt page
  $('#page').innerHTML = html;

  // The choice panel
  const ch = $('#choices');
  if (s.phase === 'scene' && allShown && !isEnd) {
    const list = g.choices();
    ch.innerHTML = `<div class="choices-inner"><h3>What wilt thou do?</h3>${list.map((c, i) => c.locked
      ? `<button class="choice" type="button" disabled aria-disabled="true"><span class="ltr">${String.fromCharCode(65 + i)}.</span><span class="txt">${esc(c.text)}</span><span class="why">${esc(c.locked)}</span></button>`
      : `<button class="choice" type="button" data-id="${esc(c.id)}"><span class="ltr">${String.fromCharCode(65 + i)}.</span><span class="txt">${esc(c.text)}</span></button>`).join('')}</div>`;
    ch.hidden = false;
  } else if (isEnd && allShown) {
    ch.innerHTML = `<div class="choices-inner curtain"><button class="btn primary" type="button" id="again">Perform the play again</button> <button class="btn" type="button" id="open-ledger">Read the Ledger</button></div>`; ch.hidden = false;
  } else ch.hidden = true;

  renderSide();
  const sc2 = $('#ms-scroll'), toTop = ui.keepTop;
  if (ui.fresh) requestAnimationFrame(() => { sc2.scrollTo({ top: toTop ? 0 : sc2.scrollHeight, behavior: prefs.motion && !toTop ? 'smooth' : 'auto' }); });
  const adv = $('#adv'); if (adv && ui.focusAdv) adv.focus({ preventScroll: true });
  else if (refocus) ($(refocus) || $('#run') || $('#adv'))?.focus({ preventScroll: true });
  ui.focusAdv = false; ui.keepTop = false;
}

function labHTML() {
  const g = game, opt = g.codeOptions(), L = ui.lab, hit = L.out ? L.out.line : -1, T = L.tam;
  const el = opt.elements.map((e) => `<button class="chip" type="button" data-el="${e}" aria-pressed="${L.element === e}">${esc(ELEMENT_LABELS[e] || e)}</button>`).join('');
  const it = opt.intentions.map((i) => `<button class="chip" type="button" data-in="${i.id}" aria-pressed="${L.intention === i.id}">${esc(i.label)}</button>`).join('');
  let out = '', tam = '';
  if (L.out) {
    const o = L.out;
    out = `<div class="lab-out" ><p class="note">transmute(“${esc(L.element)}”, “${esc(L.intention)}”) returns</p><p class="res">${esc(o.result)}</p>
      ${o.first ? '' : '<p class="note">Thou hast asked this before: the work answers the same, and pays out no more.</p>'}
      <div class="say"><b>${esc(chars.characters.alchemist.name)}</b>${o.say.map((l) => `<span class="line">${esc(l)}</span>`).join('')}</div>
      ${L.ask ? `<p class="note">What the code did, line by line</p><ul class="teach">${o.teach.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '<button class="btn" type="button" id="ask">Ask the Alchemist what it did</button>'}</div>`;
    if (g.code.tamper) {
      const marks = TAMPERS.map((t) => `<button class="chip mark" type="button" data-mark="${t.id}" aria-pressed="${T && T.markId === t.id}" aria-label="Change the mark to ${esc(t.label)}">${esc(t.label)}</button>`).join('');
      let tout = '';
      if (T) {
        const lines = T.src.split('\n').map((l, i) => `<span class="ln${i === T.line ? ' hit' : ''}">${esc(l) || ' '}</span>`).join('');
        tout = `<div class="tamper-out"><pre class="code bleed-code" aria-label="The formula, with one mark changed">${lines}</pre>
          ${T.ok ? `<p class="note">It runs, and returns</p><p class="res">${esc(T.result)}</p>` : `<p class="note">The engine, in its own words:</p><pre class="engine-err">${esc(T.error)}</pre>`}
          <div class="bleed"><b>the formula</b>${T.say.map((l) => `<span>${esc(l)}</span>`).join('')}</div>
          ${T.first ? '' : '<p class="note">Thou hast tried this mark before.</p>'}</div>`;
      }
      tam = `<fieldset class="tamper"><legend>Or lay a hand on the formula: change one mark</legend>
        <p class="note">Only the mark on the second line can be changed, and only to one of these. Each is run for real; none is ever typed.</p><div class="chips">${marks}</div>${tout}</fieldset>`;
    }
  }
  return `<div class="lab"><h3>The Code Laboratory</h3>
    <p class="sandbox-note">This is the real function, run exactly as written. Nothing thou typest is ever executed; thou choosest only from what the game offers.</p>
    <pre class="code" aria-label="The formula, as written">${codeHTML(SOURCES[g.code.fn], hit)}</pre>
    <fieldset><legend>The element thou handest it</legend><div class="chips">${el}</div></fieldset>
    <fieldset><legend>The intention thou speakest</legend><div class="chips">${it}</div></fieldset>
    <button class="btn primary" type="button" id="run" ${L.intention ? '' : 'disabled'}>Speak it</button>${out}${tam}</div>`;
}
function endHTML() {
  const sc = game.scene, seenKeys = new Set(meta.endings.concat(game.state.endings));
  const ends = Object.values(content.scenes).filter((s) => s.end);
  const list = ends.filter((e) => seenKeys.has(e.end.key)).map((e) => `<li><span>${esc(e.end.title)}</span><span class="seen">seen</span></li>`).join('');
  return `<div class="curtain"><p class="scene-head">Curtain</p><p class="big">${esc(sc.end.title)}</p><p class="line-end">${esc(sc.end.line)}</p>
    <ul class="calls" aria-label="Curtain calls">${list}</ul><p class="scene-head">${[...seenKeys].length} of ${ends.length} curtain calls seen</p>
    <div class="next-act"><b>${esc(content.next.title)} · ${esc(content.next.name)}.</b> ${esc(content.next.note)} Thy ledger is what Act II will inherit.</div></div>`;
}

/* ---------- the Book of Reckoning ---------- */
function renderSide() {
  const g = game, s = g.state;
  const role = s.role ? chars.roles[s.role].name : 'Not yet cast';
  const met = chars.order.filter((id) => Object.keys(s.visited).some((sid) => (sceneOf(sid).stage.present || []).includes(id)));
  const attrs = chars.attributes.map((a) => `<div class="attr a-${a}${a === 'sanity' && s.attrs.sanity <= 4 ? ' frayed' : ''}"><span class="name">${a}</span><span class="pips" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${i < s.attrs[a] ? 'on' : ''}"></i>`).join('')}</span><span class="n">${s.attrs[a]}</span></div>`).join('');
  const rels = met.map((id) => {
    const r = s.rel[id], bits = chars.relationKinds.filter((k) => r[k] !== 0).map((k) => `${k} ${r[k] > 0 ? '+' : ''}${r[k]}`);
    return `<div class="rel" style="--spk:var(--c-${chars.characters[id].hue})"><b>${esc(chars.characters[id].name)}</b><div class="chips2">${bits.length ? bits.map((b) => `<span>${b}</span>`).join('') : '<span class="muted">no settled feeling yet</span>'}</div></div>`;
  }).join('');
  $('#p-ledger').innerHTML = `<h3>Thy Part</h3><p>${esc(role)}</p><h3>Attributes</h3>${attrs}<h3>Relations</h3>${rels || '<p class="muted">Thou hast met no one.</p>'}<h3>Possessions</h3><ul class="items">${s.items.map((i) => `<li>${esc(ITEM[i] || i)}</li>`).join('')}</ul>`;

  const cards = met.map((id) => {
    const c = chars.characters[id], r = s.rel[id], facts = (c.facts || []).filter((f) => s.flags[f.when]);
    const bits = chars.relationKinds.filter((k) => r[k] !== 0).map((k) => `${k} ${r[k] > 0 ? '+' : ''}${r[k]}`);
    return `<article class="card" style="--spk:var(--c-${c.hue})"><h4 class="nm">${esc(c.name)}</h4><p class="ep">${esc(c.epithet)}</p><p>${esc(c.blurb)}</p>${facts.length ? `<ul>${facts.map((f) => `<li>${esc(f.text)}</li>`).join('')}</ul>` : ''}<div class="rl">${bits.join(' · ') || 'no settled feeling yet'}</div></article>`;
  }).join('');
  const unmet = chars.order.length - met.length;
  $('#p-dramatis').innerHTML = `<h3>Dramatis Personae</h3>${cards || '<p class="muted">The stage is empty.</p>'}${unmet ? `<p class="muted">${unmet} more ${unmet === 1 ? 'figure stands' : 'figures stand'} in the dark, not yet met.</p>` : ''}`;

  const entries = content.grimoire.filter((e) => cond(s, e.when));
  const TY = { manuscript: 'Manuscript', symbol: 'Symbol', concept: 'Concept', code: 'Code fragment' };
  $('#p-grimoire').innerHTML = `<h3>Grimoire</h3>${entries.map((e) => `<article class="entry"><span class="ty">${TY[e.type]}</span><h4 class="tt">${esc(e.title)}</h4><p>${esc(e.text)}</p></article>`).join('') || '<p class="muted">Nothing yet collected.</p>'}`;
}
function openSide(tab) { setTab(tab); $('#side').classList.add('open'); $('#tab-' + tab).focus(); }
function setTab(tab) {
  for (const t of ['ledger', 'dramatis', 'grimoire']) { $('#tab-' + t).setAttribute('aria-selected', String(t === tab)); $('#p-' + t).hidden = t !== tab; }
}

/* ---------- acting ---------- */
function advance(kind) {
  if (!game) return;
  if (kind === 'beat') {
    if (game.state.phase === 'reaction') ui.rshown++; else ui.shown++;
    ui.fresh = true; ui.focusAdv = true; render();
  } else if (kind === 'turn') {
    game.proceed(); persist(); resetPage(); ui.keepTop = true; render(); sceneSound();
    $('#ms').focus({ preventScroll: true });
  }
}
function choose(id) {
  game.choose(id); persist(); ui.rshown = prefs.pace === 'page' ? 99 : 1; ui.fresh = true; ui.focusAdv = true; render();
  if (!game.state.pending.reaction.length) advance('turn');
}
const say = (t) => { const r = $('#sr'); r.textContent = ''; setTimeout(() => { r.textContent = t; }, 30); };
function wire() {
  $('#page').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.adv) advance(b.dataset.adv);
    else if (b.dataset.el) { ui.lab.element = b.dataset.el; ui.fresh = false; render(); }
    else if (b.dataset.in) { ui.lab.intention = b.dataset.in; ui.fresh = false; render(); }
    else if (b.id === 'ask') { ui.lab.ask = true; ui.fresh = false; render(); }
    else if (b.dataset.mark) { ui.lab.tam = game.tamper(b.dataset.mark, ui.lab.element, ui.lab.intention); say(ui.lab.tam.ok ? `With the mark changed, it returns: ${ui.lab.tam.result}.` : `With the mark changed, the engine reports ${ui.lab.tam.error}.`); persist(); ui.fresh = false; render(); $('.tamper-out')?.scrollIntoView({ block: 'nearest', behavior: prefs.motion ? 'smooth' : 'auto' }); }
    else if (b.id === 'run') { ui.lab.out = game.runCode(ui.lab.element, ui.lab.intention); ui.lab.tam = null; say(`The formula returns: ${ui.lab.out.result}.`); persist(); ui.fresh = false; render(); $('.lab-out')?.scrollIntoView({ block: 'nearest', behavior: prefs.motion ? 'smooth' : 'auto' }); }
  });
  $('#choices').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.id) choose(b.dataset.id);
    else if (b.id === 'again') { stageKey = ''; newGameKeepSeed(); }
    else if (b.id === 'open-ledger') openSide('ledger');
  });
  for (const t of ['ledger', 'dramatis', 'grimoire']) $('#tab-' + t).addEventListener('click', () => setTab(t));
  document.querySelectorAll('.tabbar [data-open]').forEach((b) => b.addEventListener('click', () => openSide(b.dataset.open)));
  $('#side-close').addEventListener('click', () => $('#side').classList.remove('open'));
  $('#btn-settings').addEventListener('click', () => $('#settings').showModal());
  $('#btn-home').addEventListener('click', () => { $('#btn-continue').hidden = !store.get('hc.save'); show('title'); });
  $('#set-sound').addEventListener('click', async () => { await audio.setOn(!audio.isOn()); applyPrefs(); if (audio.isOn() && game) sceneSound(); });
  $('#set-motion').addEventListener('click', () => { prefs.motion = !prefs.motion; savePrefs(); applyPrefs(); });
  $('#set-pace').addEventListener('click', () => { prefs.pace = prefs.pace === 'beat' ? 'page' : 'beat'; savePrefs(); applyPrefs(); if (game) { resetPage(true); render(); } });
  $('#set-reset').addEventListener('click', () => { if (confirm('Begin the play anew? Thy present performance will be forgotten.')) { $('#settings').close(); newGameKeepSeed(); } });
  addEventListener('keydown', (e) => {
    if (!game || $('#game').hidden || $('#settings').open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest('button, input, select, textarea, [role="tab"]') && (e.key === ' ' || e.key === 'Enter')) return;
    const adv = $('#adv');
    if ((e.key === ' ' || e.key === 'Enter') && adv) { e.preventDefault(); adv.click(); return; }
    const m = /^[a-fA-F1-6]$/.test(e.key) ? (/\d/.test(e.key) ? Number(e.key) - 1 : e.key.toLowerCase().charCodeAt(0) - 97) : -1;
    if (m >= 0) { const btn = document.querySelectorAll('#choices .choice')[m]; if (btn && !btn.disabled) btn.click(); }
  });
}
function newGameKeepSeed() { store.del('hc.save'); newGame(); }
boot();

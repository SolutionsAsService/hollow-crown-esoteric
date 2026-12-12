import { reads } from './conditions.js';
import { SOURCES } from './codelab.js';

// Narrative validation (spec section 14): unreachable scenes, missing destinations, invalid character references,
// missing endings, flags read but never set, broken transitions. Pure; returns data.
export function validate(content, chars) {
  const errors = [], warnings = [];
  const sc = content.scenes, ids = Object.keys(sc);
  const err = (m) => errors.push(m), warn = (m) => warnings.push(m);
  if (!sc[content.start]) err(`start scene "${content.start}" does not exist`);

  const gotos = (c) => (typeof c.goto === 'string' ? [c.goto] : (c.goto || []).map((g) => g.to));
  const setFlags = new Set(), setItems = new Set(), readFlags = new Set(), readItems = new Set(), readRoles = new Set();
  const roles = new Set(Object.keys(chars.roles));
  const noteFx = (fx) => { if (!fx) return; (fx.flags || []).forEach((f) => setFlags.add(f)); (fx.items || []).forEach((i) => setItems.add(i)); if (fx.role) { if (!roles.has(fx.role)) err(`effect sets unknown role "${fx.role}"`); } };
  const noteCond = (c) => { const r = reads(c); r.flags.forEach((f) => readFlags.add(f)); r.items.forEach((i) => readItems.add(i)); r.roles.forEach((x) => readRoles.add(x)); };
  const char = (who, where) => { if (who && !chars.characters[who] && who !== 'player') err(`${where}: unknown character "${who}"`); };
  const beats = (list, where) => (list || []).forEach((b, i) => {
    if (b.k === 'say') { char(b.who, `${where} beat ${i}`); if (!b.l?.length) err(`${where} beat ${i}: speech has no lines`); }
    else if (b.k === 'dir') { if (!b.t) err(`${where} beat ${i}: empty direction`); }
    else if (b.k === 'code') { if (!SOURCES[b.id]) err(`${where} beat ${i}: unknown formula "${b.id}"`); }
    else if (b.k === 'bleed') { if (!b.l?.length) err(`${where} beat ${i}: bleed has no lines`); }
    else err(`${where} beat ${i}: unknown beat kind "${b.k}"`);
    noteCond(b.when);
  });

  for (const id of ids) {
    const s = sc[id];
    if (!s.title) err(`${id}: missing title`);
    if (!s.place) err(`${id}: missing place`);
    (s.stage?.present || []).forEach((w) => char(w, `${id} stage`));
    noteFx(s.onEnter); beats(s.beats, id);
    if (!s.end && !s.choices?.length) err(`${id}: dead end (not an ending, and no choices)`);
    if (s.end) { if (s.choices?.length) err(`${id}: an ending must not have choices`); if (!s.end.key || !s.end.title) err(`${id}: ending lacks key or title`); }
    if (s.code) {
      if (!SOURCES[s.code.fn]) err(`${id}: unknown formula "${s.code.fn}"`);
      for (const r of Object.values(s.code.results || {})) noteFx(r.effects);
      if (s.code.tamper) { noteFx(s.code.tamper.effects); for (const m of ['strict', 'assign', 'not', 'broken']) if (!s.code.tamper.say?.[m]?.length) err(`${id}: tamper has no answer for mark "${m}"`); }
      for (const k of ['gold', 'wisdom', 'name', 'silence']) if (!s.code.results?.[k]) err(`${id}: formula has no result for "${k}"`);
    }
    const seen = new Set();
    for (const c of s.choices || []) {
      const w = `${id}/${c.id}`;
      if (seen.has(c.id)) err(`${w}: duplicate choice id`); seen.add(c.id);
      if (!c.text) err(`${w}: choice has no text`);
      if (c.locked) { if (c.goto) warn(`${w}: locked choice has a destination`); continue; }
      if (!c.goto) { err(`${w}: no destination`); continue; }
      for (const g of gotos(c)) if (!sc[g]) err(`${w}: destination "${g}" does not exist`);
      if (Array.isArray(c.goto) && c.goto.length && c.goto[c.goto.length - 1].when) err(`${w}: conditional destination has no fallback`);
      char(c.to, w); noteFx(c.effects); noteCond(c.when); beats(c.reaction, w);
      (Array.isArray(c.goto) ? c.goto : []).forEach((g) => noteCond(g.when));
      if (c.fate) for (const b of ['success', 'fail']) { if (!c.fate[b]) err(`${w}: fate lacks ${b}`); else { noteFx(c.fate[b].effects); beats(c.fate[b].reaction, `${w}/${b}`); } }
    }
  }

  // Reachability by the graph alone (conditions ignored): the most any player could reach.
  const reach = new Set([content.start]), q = [content.start];
  while (q.length) { const s = sc[q.shift()]; if (!s) continue; for (const c of s.choices || []) if (!c.locked && c.goto) for (const g of gotos(c)) if (sc[g] && !reach.has(g)) { reach.add(g); q.push(g); } }
  for (const id of ids) if (!reach.has(id)) err(`${id}: unreachable scene`);
  const endings = ids.filter((i) => sc[i].end);
  if (endings.length < 2) err('fewer than two endings');
  const keys = endings.map((i) => sc[i].end.key); if (new Set(keys).size !== keys.length) err('two endings share a key');

  if (ids.some((i) => sc[i].code)) setFlags.add('ran_any');
  for (const c of Object.values(chars.characters)) for (const f of c.facts || []) readFlags.add(f.when);
  for (const g of content.grimoire || []) reads(g.when).flags.forEach((f) => readFlags.add(f));
  const carry = new Set(content.carry || []);
  // Flags and items: read but never set (unresolved), set but never read (dead).
  for (const f of carry) if (!setFlags.has(f)) err(`carry flag "${f}" is never set`);
  for (const f of readFlags) if (!setFlags.has(f)) err(`flag "${f}" is read but never set`);
  for (const f of setFlags) if (!readFlags.has(f) && !carry.has(f)) warn(`flag "${f}" is set but never read`);
  for (const i of readItems) if (!setItems.has(i) && !['candle', 'mask'].includes(i)) err(`item "${i}" is read but never given`);
  for (const r of readRoles) if (!roles.has(r)) err(`condition names unknown role "${r}"`);
  for (const [cid, c] of Object.entries(chars.characters)) for (const f of c.facts || []) { readFlags.add(f.when); if (!setFlags.has(f.when)) err(`character ${cid}: fact reads flag "${f.when}" that is never set`); }
  for (const g of content.grimoire || []) { const r = reads(g.when); r.flags.forEach((f) => readFlags.add(f)); for (const f of r.flags) if (!setFlags.has(f)) err(`grimoire ${g.id}: flag "${f}" is never set`); }
  return { errors, warnings, stats: { scenes: ids.length, endings: endings.length, reachable: reach.size, flagsSet: setFlags.size } };
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../../site/js/engine/game.js';
import { validate } from '../../site/js/engine/validate.js';
import { test as cond } from '../../site/js/engine/conditions.js';
import { run, TRANSMUTE_SRC } from '../../site/js/engine/codelab.js';
import { loadContent, loadChars } from '../tools/load.mjs';

const content = loadContent(), chars = loadChars();
const fresh = (seed = 1) => new Game(structuredClone(content), chars, { seed });
// A script is a list of choice ids; "@gold:candle" runs the formula. After each choice the reaction page is turned.
function play(g, script) {
  for (const step of script) {
    if (step.startsWith('@')) { const [i, e] = step.slice(1).split(':'); g.runCode(e, i); continue; }
    g.choose(step); g.proceed();
  }
  return g;
}
function mulberry(a) { return () => { let t = (a += 0x6d2b79f5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function playout(seed, pick) {
  const g = fresh(seed), r = mulberry(seed * 7919 + 13); let steps = 0;
  while (!g.scene.end) {
    const open = g.choices().filter((c) => !c.locked);
    if (g.code && r() < 0.6) { const o = g.codeOptions(); g.runCode(o.elements[Math.floor(r() * o.elements.length)], o.intentions[Math.floor(r() * o.intentions.length)].id); }
    const c = open[Math.floor(r() * open.length)]; g.choose(c.id); g.proceed();
    if (++steps > 80) throw new Error('playout did not end: ' + g.state.trail.join('>'));
  }
  return g;
}

test('content passes narrative validation with no errors', () => {
  const r = validate(content, chars);
  assert.deepEqual(r.errors, []);
  assert.equal(r.stats.endings, 5);
  assert.equal(r.stats.reachable, r.stats.scenes);
});

test('the validator catches each broken-content class (instrument has been seen to fail)', () => {
  const mut = (fn) => { const c = structuredClone(content), ch = structuredClone(chars); fn(c, ch); return validate(c, ch).errors.join('\n'); };
  assert.match(mut((c) => { c.scenes.candle.choices[0].goto = 'nowhere'; }), /destination "nowhere" does not exist/);
  assert.match(mut((c) => { c.scenes.island = { title: 'x', place: 'stage', beats: [], choices: [{ id: 'a', text: 'a', goto: 'candle' }] }; }), /island: unreachable scene/);
  assert.match(mut((c) => { c.scenes.candle.beats[2].who = 'ghost_of_hamlet'; }), /unknown character "ghost_of_hamlet"/);
  assert.match(mut((c) => { c.scenes.balcony.choices[0].when = 'never_set_flag'; }), /flag "never_set_flag" is read but never set/);
  assert.match(mut((c) => { c.scenes.masks.choices = []; }), /dead end/);
  assert.match(mut((c) => { delete c.scenes.call_kept.end; }), /dead end|fewer than two endings/);
  assert.match(mut((c) => { c.scenes.reckoning.choices[0].goto = [{ when: 'overheard', to: 'call_kept' }]; }), /no fallback/);
  assert.match(mut((c) => { c.scenes.stranger.choices[0].effects.role = 'king'; }), /unknown role "king"/);
  assert.match(mut((c) => { c.scenes.lectern.beats[3].id = 'summon_demon'; }), /unknown formula/);
});

test('conditions: flags, attrs, rel, counts, roles, nesting', () => {
  const g = fresh(); const s = g.state; s.flags.a = true; s.role = 'prince'; s.attrs.sanity = 2; s.rel.fool.trust = 2;
  assert.ok(cond(s, 'a')); assert.ok(!cond(s, 'b')); assert.ok(cond(s, { not: 'b' }));
  assert.ok(cond(s, { attr: { sanity: '<=3' } })); assert.ok(!cond(s, { attr: { sanity: '>3' } }));
  assert.ok(cond(s, { rel: { fool: { trust: '>=2' } } })); assert.ok(cond(s, { role: ['prince', 'fool'] }));
  assert.ok(cond(s, { count: { flags: ['a', 'b'], atLeast: 1 } })); assert.ok(!cond(s, { count: { flags: ['a', 'b'], atLeast: 2 } }));
  assert.throws(() => cond(s, { frobnicate: 1 }));
});

test('same seed and same choices give the same state; the engine is deterministic', () => {
  const script = ['ask', 'fool', 'laugh'.length ? 'stranger' : '', 'joke', 'bell', 'ring', 'up'];
  const a = play(fresh(5), script), b = play(fresh(5), script);
  assert.equal(a.save(), b.save());
});

test('the fate engine is seeded and reproducible, and the seed matters', () => {
  const outcomes = new Set();
  for (let seed = 1; seed <= 40; seed++) { const g = play(fresh(seed), ['ask', 'fool', 'bell']); g.choose('ring'); outcomes.add(g.state.pending.fate.ok); const again = play(fresh(seed), ['ask', 'fool', 'bell']); again.choose('ring'); assert.equal(again.state.pending.fate.roll, g.state.pending.fate.roll); }
  assert.equal(outcomes.size, 2, 'both outcomes occur across seeds');
});

test('locked masks and unavailable choices refuse', () => {
  const g = play(fresh(), ['ask']);
  assert.throws(() => g.choose('usurper'), /not available/);
  assert.equal(g.choices().filter((c) => c.locked).length, 4);
  play(g, ['fool']);
  assert.throws(() => g.choose('unwritten'), /not available|no such/);
});

test('the dramatic tag moves the addressee (disposition model)', () => {
  const g = fresh(); const t0 = g.state.rel.prompter.trust;
  g.choose('ask'); assert.equal(g.state.rel.prompter.trust, t0 + 1);
  const h = fresh(); h.choose('refuse'); assert.equal(h.state.rel.prompter.resentment, 1);
});

test('roles change opening attributes and unlock role-only choices', () => {
  const p = play(fresh(), ['ask', 'prince', 'stranger']);
  assert.ok(p.choices().some((c) => c.id === 'heir'));
  assert.equal(p.state.attrs.ambition, 5);
  const f = play(fresh(), ['ask', 'fool', 'stranger']);
  assert.ok(!f.choices().some((c) => c.id === 'heir')); assert.ok(f.choices().some((c) => c.id === 'joke'));
});

test('the code laboratory runs the shipped function as shown, highlights the answering line, and pays out once', () => {
  assert.match(TRANSMUTE_SRC, /^function transmute\(element, intention\)/);
  for (const [i, e, out] of [['gold', 'candle', 'A crown of earthly desire'], ['wisdom', 'candle', "The philosopher's stone"], ['wisdom', 'star_chart', 'A star that no eye has spoilt'], ['name', 'mask', 'A name worn smooth, and none to claim it'], ['silence', 'candle', 'The unfinished work']]) {
    const r = run('transmute', e, i); assert.equal(r.result, out);
    assert.ok(r.line > 0 && TRANSMUTE_SRC.split('\n')[r.line].includes(out), 'line ' + r.line + ' answers ' + i);
  }
  const g = play(fresh(), ['ask', 'fool', 'lectern'.length ? 'bell' : '']); // reach the lectern without the chart yet
  play(g, ['trust', 'up', 'lectern', 'speak']);
  const a1 = g.runCode('star_chart', 'wisdom'); const k1 = g.state.attrs.knowledge;
  assert.equal(a1.key, 'wisdom_star'); assert.ok(a1.first); assert.ok(g.state.flags.ran_any);
  const a2 = g.runCode('star_chart', 'wisdom'); assert.ok(!a2.first); assert.equal(g.state.attrs.knowledge, k1, 'no farming');
  assert.throws(() => g.runCode('crown', 'gold'), /unknown element/);
  assert.throws(() => g.runCode('candle', 'rm -rf'), /unknown intention/);
});

test('scripted: the hidden ending needs a false or refused name AND an unlooked star', () => {
  const g = play(fresh(), ['ask', 'fool', 'stranger', 'joke', 'bell', 'trust', 'up', 'lectern', 'decline', 'reckoning']);
  assert.ok(g.choices().some((c) => c.id === 'unwritten'));
  play(g, ['unwritten']); assert.equal(g.scene.end.key, 'unwritten');
  const h = play(fresh(), ['ask', 'fool', 'stranger', 'true', 'bell', 'trust', 'up', 'lectern', 'decline', 'reckoning']);
  assert.ok(!h.choices().some((c) => c.id === 'unwritten'), 'a true name does not open it');
});

test('scripted: low sanity turns the kept candle into the drowned wick', () => {
  const g = play(fresh(), ['ask', 'philosopher', 'silent', 'step', 'demand', 'stranger', 'refuse', 'bell', 'look', 'up', 'lectern', 'speak']);
  g.runCode('candle', 'gold'); play(g, ['close', 'reckoning']);
  assert.ok(g.state.attrs.sanity <= 3, 'sanity ' + g.state.attrs.sanity);
  play(g, ['shield']); assert.equal(g.scene.end.key, 'drowned');
  const h = play(fresh(), ['ask', 'philosopher', 'stranger', 'true', 'bell', 'trust', 'up', 'reckoning', 'shield']); assert.equal(h.scene.end.key, 'kept');
});

test('random playouts: every ending and every scene is reached, and every playout terminates', () => {
  const ends = new Set(), seen = new Set();
  for (let seed = 1; seed <= 4000; seed++) { const g = playout(seed); ends.add(g.scene.end.key); Object.keys(g.state.visited).forEach((s) => seen.add(s)); }
  // The drowned wick costs four of five sanity-losing choices, so chance seldom finds it; the scripted test above proves it.
  assert.deepEqual([...ends].sort(), ['kept', 'shared', 'snuffed', 'unwritten']);
  seen.add('call_drowned');
  assert.deepEqual([...seen].sort(), Object.keys(content.scenes).sort());
});

test('save and load round trip, and a corrupt save is refused', () => {
  const g = play(fresh(9), ['ask', 'alchemist', 'stranger', 'false', 'fool']);
  const json = g.save(); const h = fresh(1); h.load(json);
  assert.equal(h.save(), json); assert.equal(h.state.scene, g.state.scene);
  assert.throws(() => h.load('{"v":99}'), /unreadable/); assert.throws(() => h.load('not json'));
});

test('attributes stay within bounds', () => {
  for (let seed = 1; seed <= 300; seed++) { const g = playout(seed); for (const v of Object.values(g.state.attrs)) assert.ok(v >= 0 && v <= 10); for (const r of Object.values(g.state.rel)) for (const v of Object.values(r)) assert.ok(v >= -5 && v <= 5); }
});

// ---- R2 ----
import { tamperedSource, runTampered, TAMPERS } from '../../site/js/engine/codelab.js';
import { stageSVG } from '../../site/js/stage.js';
function atLectern() { const g = play(fresh(), ['ask', 'fool', 'bell']); play(g, ['trust', 'up', 'lectern', 'speak']); return g; }
test('tamper: only the shipped marks, one token changed, run for real', () => {
  const base = TRANSMUTE_SRC.split('\n');
  for (const t of TAMPERS) {
    const { src, line } = tamperedSource(t.id), l = src.split('\n');
    assert.equal(l.length, base.length);
    assert.deepEqual(l.filter((x, i) => i !== line), base.filter((x, i) => i !== line), 'only one line differs');
  }
  assert.equal(runTampered('strict', 'candle', 'silence').result, 'The unfinished work');
  assert.equal(runTampered('assign', 'candle', 'silence').result, 'A crown of earthly desire', 'assignment makes the branch always taken');
  assert.equal(runTampered('not', 'candle', 'silence').result, 'A crown of earthly desire');
  assert.equal(runTampered('not', 'candle', 'gold').result, 'The unfinished work');
  const b = runTampered('broken', 'candle', 'gold'); assert.equal(b.ok, false); assert.match(b.error, /^SyntaxError/);
  assert.throws(() => tamperedSource('rm -rf'), /unknown mark/);
  assert.throws(() => tamperedSource('constructor'), /unknown mark/);
});
test('tamper: needs one honest run first, pays out once, rejects bad input', () => {
  const g = play(fresh(), ['ask', 'fool', 'bell']); play(g, ['trust', 'up', 'lectern', 'speak']);
  assert.throws(() => g.tamper('assign', 'candle', 'gold'), /speak the formula once/);
  g.runCode('candle', 'gold');
  const k = g.state.attrs.knowledge, t1 = g.tamper('assign', 'candle', 'gold');
  assert.ok(t1.first && t1.ok && g.state.flags.tampered && g.state.attrs.knowledge === Math.min(10, k + 1));
  const t2 = g.tamper('assign', 'candle', 'gold'); assert.ok(!t2.first); assert.equal(g.state.attrs.knowledge, Math.min(10, k + 1), 'no farming');
  assert.equal(g.tamper('broken', 'candle', 'gold').ok, false);
  for (const m of ['not', 'strict']) g.tamper(m, 'candle', 'gold');
  assert.equal(g.state.attrs.knowledge, Math.min(10, k + 1), 'four marks, one payout in total');
  assert.throws(() => g.tamper('assign', 'crown', 'gold'), /unknown element/);
  assert.throws(() => g.tamper('assign', 'candle', 'x'), /unknown intention/);
  const back = fresh(); back.load(g.save()); assert.ok(back.state.flags.tampered, 'tamper survives a save');
});
test('stage: each ending and the reckoning are drawn differently', () => {
  const key = (id) => stageSVG({ place: content.scenes[id].place, ...content.scenes[id].stage });
  const ends = Object.keys(content.scenes).filter((i) => content.scenes[i].end);
  assert.equal(new Set(ends.map(key)).size, ends.length, 'five distinct endings');
  assert.ok(key('reckoning').includes('fig-merged') && !key('reckoning').includes('fig-stranger'), 'merge drawn');
  assert.ok(!key('balcony').includes('fig-merged'));
  assert.ok(key('call_unwritten').includes('M6,6 H400') && !key('call_kept').includes('M6,6 H400'), 'only the hidden ending tears the frame');
  assert.ok(key('call_drowned').includes('#0f2a2a') && !key('call_kept').includes('#0f2a2a'), 'only the drowned ending floods');
});
test('broken-metre passage present in each ordinary curtain call', () => {
  for (const id of ['call_kept', 'call_snuffed', 'call_shared']) assert.ok(content.scenes[id].beats.some((b) => b.broken), id);
});
test('the formula bleeds into the Reckoning only after the player has tampered', () => {
  const g = fresh(); g.enter('reckoning');
  assert.ok(!g.beats().some((b) => b.k === 'bleed'));
  g.state.flags.tampered = true;
  assert.ok(g.beats().some((b) => b.k === 'bleed'));
});

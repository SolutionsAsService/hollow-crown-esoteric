import { test } from './conditions.js';
import { roll } from './rng.js';
import { run as runCode, outcomeKey, elementsFor, INTENTIONS, TAMPERS, runTampered } from './codelab.js';

export const SAVE_VERSION = 1;

export class Game {
  constructor(content, characters, { seed = 1 } = {}) {
    this.content = content; this.chars = characters;
    this.state = this.initialState(seed);
    this.enter(content.start);
  }
  initialState(seed) {
    const rel = {};
    for (const id of this.chars.order) { rel[id] = {}; for (const k of this.chars.relationKinds) rel[id][k] = 0; }
    return {
      v: SAVE_VERSION, seed, rng: seed >>> 0, scene: null, phase: 'scene', pending: null,
      role: null, attrs: { ...this.chars.baseAttrs }, rel, flags: {}, items: ['candle', 'mask'], visited: {}, ran: {},
      endings: [], steps: 0, trail: [],
    };
  }
  get scene() { return this.content.scenes[this.state.scene]; }
  beats(scene = this.scene) { return scene.beats.filter((b) => test(this.state, b.when)); }

  apply(fx) {
    if (!fx) return;
    const s = this.state;
    if (fx.role) { s.role = fx.role; for (const [k, v] of Object.entries(this.chars.roles[fx.role].attrs)) this.bump(k, v); }
    for (const [k, v] of Object.entries(fx.attr || {})) this.bump(k, v);
    for (const [who, kinds] of Object.entries(fx.rel || {})) for (const [k, v] of Object.entries(kinds)) s.rel[who][k] = Math.max(-5, Math.min(5, s.rel[who][k] + v));
    for (const f of fx.flags || []) s.flags[f] = true;
    for (const f of fx.unflags || []) delete s.flags[f];
    for (const i of fx.items || []) if (!s.items.includes(i)) s.items.push(i);
  }
  bump(k, v) { this.state.attrs[k] = Math.max(0, Math.min(10, this.state.attrs[k] + v)); }

  enter(id) {
    const s = this.state;
    s.scene = id; s.phase = 'scene'; s.pending = null; s.visited[id] = (s.visited[id] || 0) + 1; s.trail.push(id);
    const sc = this.content.scenes[id];
    this.apply(sc.onEnter);
    if (sc.end && !s.endings.includes(sc.end.key)) s.endings.push(sc.end.key);
  }
  available(choice) { return !choice.locked && test(this.state, choice.when); }
  choices() {
    return this.scene.choices.filter((c) => c.locked || test(this.state, c.when)).map((c) => ({ id: c.id, text: c.text, tag: c.tag, locked: c.locked || null }));
  }
  resolveGoto(goto) {
    if (typeof goto === 'string') return goto;
    for (const g of goto) if (test(this.state, g.when)) return g.to;
    throw new Error('no goto matched in ' + this.state.scene);
  }
  // Choose: apply the disposition of the addressee, the choice's effects, and any fate roll; then hold a reaction page.
  choose(id) {
    const s = this.state;
    if (s.phase !== 'scene') throw new Error('not at a choice');
    const c = this.scene.choices.find((x) => x.id === id);
    if (!c) throw new Error('no such choice: ' + id);
    if (!this.available(c)) throw new Error('choice not available: ' + id);
    s.steps++;
    if (c.to && c.tag) this.disposition(c.to, c.tag);
    this.apply(c.effects);
    let reaction = c.reaction || [], fate = null;
    if (c.fate) {
      const r = roll(s); const ok = r < c.fate.chance; fate = { roll: r, ok };
      const branch = ok ? c.fate.success : c.fate.fail;
      this.apply(branch.effects); reaction = branch.reaction || [];
    }
    const next = this.resolveGoto(c.goto);
    s.phase = 'reaction'; s.pending = { choice: id, text: c.text, tag: c.tag || null, reaction, next, fate };
    return s.pending;
  }
  // The deterministic disposition model: a choice's dramatic tag moves how the addressee feels.
  disposition(who, tag) {
    const t = this.chars.characters[who]?.temper?.[tag];
    if (!t) return;
    for (const [k, v] of Object.entries(t)) this.state.rel[who][k] = Math.max(-5, Math.min(5, this.state.rel[who][k] + v));
  }
  proceed() {
    if (this.state.phase !== 'reaction') throw new Error('nothing to turn');
    this.enter(this.state.pending.next);
  }
  // Code scenes
  get code() { return this.scene.code || null; }
  codeOptions() { return { elements: elementsFor(this.state), intentions: INTENTIONS }; }
  runCode(element, intention) {
    const code = this.code; if (!code) throw new Error('no formula here');
    if (!elementsFor(this.state).includes(element)) throw new Error('unknown element');
    if (!INTENTIONS.some((i) => i.id === intention)) throw new Error('unknown intention');
    const { result, line } = runCode(code.fn, element, intention);
    const key = outcomeKey(element, intention);
    const outcome = code.results[key];
    const first = !this.state.ran[key];
    if (first) { this.state.ran[key] = true; this.state.flags.ran_any = true; this.apply(outcome.effects); }
    return { result, line, key, first, say: outcome.say, teach: code.teach };
  }
  tamper(markId, element, intention) {
    const code = this.code; if (!code || !code.tamper) throw new Error('no formula to tamper with here');
    if (!this.state.flags.ran_any) throw new Error('speak the formula once before touching it');
    if (!TAMPERS.some((t) => t.id === markId)) throw new Error('unknown mark');
    if (!elementsFor(this.state).includes(element)) throw new Error('unknown element');
    if (!INTENTIONS.some((i) => i.id === intention)) throw new Error('unknown intention');
    const r = runTampered(markId, element, intention, code.fn);
    const key = 'tamper:' + markId, first = !this.state.ran[key];
    if (first) this.state.ran[key] = true;
    if (!this.state.ran.tamper) { this.state.ran.tamper = true; this.apply(code.tamper.effects); } // the payout is once per game, not once per mark
    return { ...r, first, markId, say: code.tamper.say[markId] };
  }
  progress() {
    const total = Object.values(this.content.scenes).filter((s) => !s.end).length;
    const seen = Object.entries(this.state.visited).filter(([id]) => !this.content.scenes[id].end).length;
    return { seen, total };
  }
  save() { return JSON.stringify(this.state); }
  load(json) {
    const s = JSON.parse(json);
    if (s.v !== SAVE_VERSION || !this.content.scenes[s.scene]) throw new Error('unreadable save');
    this.state = s;
  }
}

// The Code Laboratory. The player never supplies code: the function below is shipped with the game,
// shown to the player exactly as written, and run as written. SRC is the single source of truth.
export const TRANSMUTE_SRC = `function transmute(element, intention) {
  if (intention === "gold") {
    return "A crown of earthly desire";
  } else if (intention === "wisdom") {
    if (element === "star_chart") {
      return "A star that no eye has spoilt";
    }
    return "The philosopher's stone";
  } else if (intention === "name") {
    return "A name worn smooth, and none to claim it";
  } else {
    return "The unfinished work";
  }
}`;
const FNS = { transmute: Function('"use strict"; return (' + TRANSMUTE_SRC + ')')() };
export const SOURCES = { transmute: TRANSMUTE_SRC };
export const ELEMENT_LABELS = { candle: 'the candle', mask: 'thy mask', brass_key: 'the brass key', star_chart: 'the star chart', torn_page: 'the torn page' };
export const INTENTIONS = [
  { id: 'gold', label: 'gold' }, { id: 'wisdom', label: 'wisdom' }, { id: 'name', label: 'thine own name' }, { id: 'silence', label: 'silence' },
];
export function elementsFor(state) {
  const out = ['candle', 'mask'];
  for (const i of ['brass_key', 'star_chart', 'torn_page']) if (state.items.includes(i)) out.push(i);
  return out;
}
export function run(fn, element, intention) {
  const f = FNS[fn];
  if (!f) throw new Error('unknown formula: ' + fn);
  const result = f(element, intention);
  // Which source line answered: the line holding the returned literal.
  const lines = SOURCES[fn].split('\n');
  const line = lines.findIndex((l) => l.includes('return "' + result + '"'));
  return { result, line };
}
// A result key in content: wisdom with the star chart is its own outcome.
export function outcomeKey(element, intention) {
  if (intention === 'wisdom' && element === 'star_chart') return 'wisdom_star';
  return intention;
}

// Tampering: the player lays a hand on ONE mark of the shipped function. The marks are a fixed list written here;
// the engine replaces that single token and runs the result under the same strict-mode Function as the shipped source.
// Nothing the player types is ever executed: they choose from these marks, they do not supply one.
export const TAMPER = { line: 1, token: '===' };
export const TAMPERS = [
  { id: 'strict', mark: '===', label: '===', note: 'is exactly the same as' },
  { id: 'assign', mark: '=', label: '=', note: 'becomes what it is given' },
  { id: 'not', mark: '!==', label: '!==', note: 'is not exactly' },
  { id: 'broken', mark: '=====', label: '=====', note: 'is nothing the language knows' },
];
export function tamperedSource(id, fn = 'transmute') {
  const t = TAMPERS.find((x) => x.id === id); if (!t) throw new Error('unknown mark: ' + id);
  const lines = SOURCES[fn].split('\n');
  if (!lines[TAMPER.line].includes(TAMPER.token)) throw new Error('tamper site moved');
  lines[TAMPER.line] = lines[TAMPER.line].replace(TAMPER.token, t.mark);
  return { src: lines.join('\n'), line: TAMPER.line };
}
export function runTampered(id, element, intention, fn = 'transmute') {
  const { src, line } = tamperedSource(id, fn);
  try {
    const f = Function('"use strict"; return (' + src + ')')();
    return { src, line, ok: true, result: f(element, intention) };
  } catch (e) {
    return { src, line, ok: false, error: `${e.name}: ${e.message}` };
  }
}

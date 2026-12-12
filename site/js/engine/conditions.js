// Conditions are data. A string is a flag; objects combine them. Nothing here runs code from content.
const OPS = { '>=': (a, b) => a >= b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '<': (a, b) => a < b, '==': (a, b) => a === b };
function cmp(value, spec) {
  if (typeof spec === 'number') return value === spec;
  const m = /^(>=|<=|==|>|<)\s*(-?\d+)$/.exec(String(spec));
  if (!m) throw new Error('bad comparison: ' + spec);
  return OPS[m[1]](value, Number(m[2]));
}
export function test(state, cond) {
  if (cond === undefined || cond === null || cond === true) return true;
  if (typeof cond === 'string') return !!state.flags[cond];
  if (cond.not !== undefined) return !test(state, cond.not);
  if (cond.all) return cond.all.every((c) => test(state, c));
  if (cond.any) return cond.any.some((c) => test(state, c));
  if (cond.role) return cond.role.includes(state.role);
  if (cond.item) return state.items.includes(cond.item);
  if (cond.visited) return !!state.visited[cond.visited];
  if (cond.attr) return Object.entries(cond.attr).every(([k, spec]) => cmp(state.attrs[k], spec));
  if (cond.rel) return Object.entries(cond.rel).every(([who, kinds]) => Object.entries(kinds).every(([k, spec]) => cmp(state.rel[who]?.[k] ?? 0, spec)));
  if (cond.count) return cond.count.flags.filter((f) => state.flags[f]).length >= cond.count.atLeast;
  throw new Error('unknown condition: ' + JSON.stringify(cond));
}
// Every flag, item or role a condition reads; used by the validator.
export function reads(cond, out = { flags: new Set(), items: new Set(), roles: new Set() }) {
  if (cond === undefined || cond === null || cond === true) return out;
  if (typeof cond === 'string') { out.flags.add(cond); return out; }
  if (cond.not !== undefined) return reads(cond.not, out);
  for (const k of ['all', 'any']) if (cond[k]) cond[k].forEach((c) => reads(c, out));
  if (cond.role) cond.role.forEach((r) => out.roles.add(r));
  if (cond.item) out.items.add(cond.item);
  if (cond.count) cond.count.flags.forEach((f) => out.flags.add(f));
  return out;
}

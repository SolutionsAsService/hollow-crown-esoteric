// Seeded generator (mulberry32). The state is one 32-bit integer so it can live in a save file.
export function nextFloat(state) {
  let t = (state.rng = (state.rng + 0x6d2b79f5) >>> 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return { value: ((t ^ (t >>> 14)) >>> 0) / 4294967296 };
}
export function roll(state) { return nextFloat(state).value; }

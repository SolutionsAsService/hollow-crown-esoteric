// Sound is synthesised, never downloaded, and is off until the player turns it on. Candle crackle, a low drone, a bell.
let ctx = null, master = null, drone = null, crackle = null, on = false;
export const isOn = () => on;
function ensure() {
  if (ctx) return;
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
}
function startDrone() {
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220; lp.connect(master);
  const g = ctx.createGain(); g.gain.value = 0.05; g.connect(lp);
  drone = [55, 82.7, 110.4].map((f, i) => { const o = ctx.createOscillator(); o.type = i ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = i * 4; o.connect(g); o.start(); return o; });
}
function tick() {
  if (!on) return;
  const n = ctx.createBufferSource(), len = 400 + Math.floor(Math.random() * 900);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  n.buffer = buf; const g = ctx.createGain(); g.gain.value = 0.08 + Math.random() * 0.12;
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800; n.connect(hp); hp.connect(g); g.connect(master); n.start();
  crackle = setTimeout(tick, 120 + Math.random() * 1400);
}
export async function setOn(v) {
  on = v; ensure();
  if (v) { await ctx.resume(); if (!drone) startDrone(); master.gain.setTargetAtTime(0.6, ctx.currentTime, 0.3); tick(); }
  else { master.gain.setTargetAtTime(0, ctx.currentTime, 0.2); clearTimeout(crackle); }
}
// Thirteen strokes, each softer, each a little later: the bell beneath the stage.
export function toll(strokes = 13) {
  if (!on) return;
  for (let i = 0; i < strokes; i++) {
    const t = ctx.currentTime + i * 1.15, amp = 0.35 * Math.pow(0.93, i);
    for (const [f, a] of [[98, 1], [196, 0.55], [294.6, 0.32], [415, 0.2]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp * a, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 3.3);
    }
  }
}

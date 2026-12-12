// Writes three save games as JSON (for screenshots and probes): the lectern, a low-Sanity balcony, and the ending "kept".
import { Game } from '../../site/js/engine/game.js';
import { loadContent, loadChars } from './load.mjs';
import fs from 'node:fs';
const out = process.argv[2] || '.';
const mk = () => new Game(structuredClone(loadContent()), loadChars(), { seed: 7 });
const play = (g, s) => { for (const x of s) { g.choose(x); g.proceed(); } return g; };
const a = play(mk(), ['ask', 'fool', 'bell']); play(a, ['trust', 'up', 'lectern', 'speak']);
const b = mk(); play(b, ['ask']); b.state.attrs.sanity = 1;
const c = mk(); c.enter('call_kept'); const r = mk(); r.enter('reckoning');
fs.writeFileSync(out + '/kept.json', c.save()); fs.writeFileSync(out + '/reckoning.json', r.save());
fs.writeFileSync(out + '/lectern.json', a.save()); fs.writeFileSync(out + '/lowsanity.json', b.save());
console.log(a.state.scene, b.state.scene);

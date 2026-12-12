# The Hollow Crown

A browser game of Shakespearean verse, branching choice and esoteric craft. This repository holds the **first playable slice (MVP): Act I, "The Empty Theatre"**. The full design is in [`design/master-prompt.md`](design/master-prompt.md).

![Title screen](docs/screens/title-d.png)

| The stage | The code lab | The ending |
|---|---|---|
| ![Balcony](docs/screens/d-balcony.png) | ![Code lab](docs/screens/d-code.png) | ![Curtain call](docs/screens/d-end.png) |

On a phone (375 px wide): ![Balcony](docs/screens/m-balcony.png) ![Code lab](docs/screens/m-code.png) ![Ledger](docs/screens/m-ledger.png)

The code lab after tampering, the Reckoning (the two figures fused), and the house at low Sanity: ![Tamper](docs/screens/r2-d-lab-broken.png) ![Reckoning](docs/screens/r2-d-reckoning.png) ![Low Sanity](docs/screens/r2-d-lowsanity.png)

## What is in it

- 16 scenes, 5 endings (one hidden, one reached only by losing your wits), choices gated by flags, attributes, possessions and a seeded fate roll.
- Four roles, five characters whose disposition toward you shifts with what you do, a Ledger, a Dramatis Personae and a Grimoire.
- **A code lab as a mechanic.** One scene shows you a real function, `transmute`, and lets you choose its element and intention; then lay a hand on it and change one mark (`===`, `=`, `!==` or a broken form) and watch the engine run it, or fail with its own SyntaxError. You choose from four shipped marks; typed code is never executed.
- Pure ES modules, JSON content, no build step. Hand-drawn SVG stage; sound is synthesised in WebAudio and off by default.

## Not built (honest scope)

Acts II to V, and the PyTorch milestone of the master prompt, are **not** built. The verse is unreviewed by a poet. Only Chromium has been tested; audio has not been heard by a person.

## Run it

```bash
cd site && python3 -m http.server 8030   # then open http://localhost:8030/
```

```bash
node _src/tools/validate.mjs             # narrative graph: reachability, dead ends, endings
node --test _src/tests/engine.test.mjs   # 19 engine tests
node _src/tools/check_hosting.mjs        # Shadw/Vercel files agree
python3 _src/tools/palette.py            # reproduces the palette figures from the stylesheet
node _src/tools/e2e.mjs http://127.0.0.1:8030 "$(npm root -g)"   # keyboard-only play + Mobile Floor probe (needs Playwright)
node _src/tools/floor.mjs "$(npm root -g)"                         # Mobile Floor at 3 sizes
node _src/tools/a11y.mjs <saves dir> "$(npm root -g)"            # lab keyboard, focus, forced colours (saves from r2saves.mjs)
node _src/tools/toll.mjs "$(npm root -g)"                         # the bell sway, and that reduced motion switches it off
```

URL options: `?seed=N`, `?pace=page`, `?begin`.

## Hosting

Static, no build: `fluid.json` serves `site/`. Address: `https://hollow-crown-esoteric.shadw.app`.

The design log is in [`DESIGN-LOG.md`](DESIGN-LOG.md); the font licence is `site/fonts/LICENSE-im-fell.txt`.

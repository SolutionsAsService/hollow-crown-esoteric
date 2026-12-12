# R2 evidence: The Hollow Crown, Act I, after moves M5 to M10 (author-written; seats do not re-measure unless their brief says so)

Round R1 (five seats) returned OBJECT x5; its verdicts are in `_src/panel/R1/verdicts/` and the resolutions in `DESIGN-LOG.md` section 3.
This round re-seats the four R1 style seats and Cairo on the changed state, and adds **Mace (Inclusion)**, who did not sit in R1.

## What changed since R1 (each with its measurement; screenshots in `_src/panel/R2/shots/`)
- **M5** (R1): choice tray no longer covers the verse; bottom fade marks the scroll cut. See `d-balcony.png`.
- **M6** per-scene art: Reckoning draws the Prompter and Stranger as one fused figure (`r2-d-reckoning.png`); endings each differ (lit audience in kept/shared, dark house in snuffed, floodwater in drowned, torn gilt frame in unwritten). Test asserts five distinct ending drawings and that only the hidden ending tears the frame. On wide screens the ending stage row is taller (250px min) so the audience shows (`r2-d-kept.png`). Not yet drawn: Astronomer in Reckoning (not required by the scene text).
- **M7** raw source first: the three explaining lines are behind a button "Ask the Alchemist what it did".
- **M8** tamper: after one honest run the player picks ONE of four shipped marks (`===`, `=`, `!==`, `=====`) for the second line of the real function; the engine replaces that token and runs it under the same strict `Function`. `=====` shows the engine's real `SyntaxError`. First tamper sets flag `tampered` and +1 Knowledge once. Nothing typed is ever executed; the player chooses from a fixed list. Tests: 4 new (18 total, all pass). See `r2-d-lab-tamper.png`, `r2-d-lab-broken.png`, `r2-m-lab-tamper.png`.
- **M9** the formula answers in a black, monospaced, unthemed block outside the manuscript's typography. Measured: colour rgb(167,240,189) on rgb(0,0,0) = 15.84:1 (WCAG formula, same functions as palette.py); its small label #7FC796 on black = 10.51:1, 14px, at both sizes.
- **M10** (a) the bell scene now tolls the interface 13 times: `.play` animation `toll`, iteration count 13, a 2px sway; measured: animation name `toll`, 13 iterations, sideways scroll 0 (it was 1 until `#game{overflow-x:clip}`); under `prefers-reduced-motion` the animation is `none`. (b) Sanity <=4: a 1px ghost shadow on manuscript lines and dashed, hatched Ledger pips; Sanity <=2: lines skewed 1.2 degrees. Static, no animation. Number stays visible. See `r2-d-lowsanity.png` (Sanity set to 1). (c) the three ordinary curtain calls each carry one broken-metre Prompter passage (staggered, mid-foot stops).

## Measurements at the final state (scripts committed in `_src/tools/`)
- `validate.mjs`: 16 scenes, 5 endings, 16 reachable, flagsSet 33. `engine.test.mjs`: 18 pass, 0 fail. `check_hosting.mjs`: passed.
- Mobile Floor, `floor.mjs` (title, scene, lab, side sheet, settings at 390x844, 375x812, 1280x800) AND `r2probe.mjs` (lab after a run, after a tamper, after the broken mark, Sanity 1, reckoning, an ending, at 1280x800 and 390x844 touch): 0 targets <44px, 0 text <12px, 0 sideways scroll. The r2 probe found one real defect first (the `===` mark button was 41px wide); fixed with min-width 48px and re-measured.
- `e2e.mjs`: keyboard-only play reaches "The Candle Kept"; probe catches a planted 20px button.
- `palette.py`: min dE76 42.3 (dark), 35.8 (parchment); deep hues 4.74 to 10.94:1. Unchanged by R2 (no hue edited).
- Not measured: the contrast of manuscript text under the ghost shadow at Sanity <=2 (colour unchanged, shadow only); the bell's sound by ear; non-Chromium browsers; screen-reader behaviour of the tamper block (it has role=status and aria-labels, never run under a reader); first-screen bytes.

## Honest limits
The player still never types code; "lay a hand on the formula" is a choice among four shipped marks. The verse is mine and unreviewed by a poet. PyTorch milestone and Acts II to V are not built.

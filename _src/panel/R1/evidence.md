# R1 evidence: The Hollow Crown, Act I MVP (author-written; seats do not re-measure)

Artifact: static browser game, `site/` (pure ES modules, JSON content). Act I "The Empty Theatre" only: 16 scenes, 5 endings,
1 code-lab scene (player picks element + intention; shipped `transmute` function runs, never player code), seeded fate rolls,
Ledger / Dramatis Personae / Grimoire panels. NOT built: Acts II-V, PyTorch milestone (master prompt milestone 5), audio is
synthesised only and off by default. Everything is MVP; the verse is mine, unreviewed by a poet.

Screenshots (open them): `_src/panel/R1/shots/` — title-d, title-m, d-masks, d-balcony, d-stranger, d-bell, d-lectern, d-code,
d-reckoning, d-end (1280x800); title-m, m-balcony, m-code, m-ledger, m-dramatis, m-grimoire, m-end (375-390 wide).

Measurements (scripts: `_src/tools/validate.mjs`, `_src/tests/engine.test.mjs`, `_src/tools/e2e.mjs`, scratch floor probe):
- Narrative validator: 16 scenes, 16 reachable, 5 endings, 0 dead ends, 0 unreachable; 9 mutation classes detected.
- node:test 14/14 pass incl. 4000 random playouts reaching 4 endings by chance; 5th (drowned) proven by scripted path.
- Mobile Floor at 390x844, 375x812, 1280x800 over title/scene/lab/side sheet/settings: 0 targets <44px, 0 text <12px,
  0 sideways scroll. The probe was proven to fail on a planted 20px button.
- First screen (title) art bottom edge equals viewport height at all three sizes (complete, no sideways scroll).
- Palette (source: the playhouse itself: mahogany, burgundy velvet, gilt, parchment, candle): character hues bright-on-dark
  min dE76 42.3; deep-on-parchment min dE 35.8, all >=4.7:1; ink on parchment 12.85:1.
- Keyboard-only e2e at 390x844 reached an ending without page errors.
Caveats: dE is CIE76. Audio unverified by ear. Only Chromium tested. Verse quality is a judgment, not measured.
Landing: this is a game, so the First-screen rule is applied to the title screen, one signature figure (the stage).

# DESIGN-LOG: The Hollow Crown, Act I (MVP slice)

**Honest header.** Run by a single author with five panel agents, *lean*, bounded to one WHOLE round (R1). Decision Records were
written **after** the build, not before each move (a deviation from Step 2a). S2 and S3 are **not met**; the run is incomplete
and the Open frontier says where to resume. This run is **not** in the DADA ledger (`import_log.py` not run).

## 1. Traversal Plan
- **Brief:** build the first playable slice (Act I) of `design/master-prompt.md` as a browser game, with screenshots, as an MVP.
- **Mode:** Autonomous (art on its own terms; no client or market constraint). **Run type:** Full (empty repo). **Cost:** lean.
- **Bound:** one panel round, then measured fixes ("first slice ... MVP").
- **Tools:** Skill `dada`; `pick_panel.py` (table below); Playwright (screenshots, probes); node:test; no graph tool (Mermaid text only); Agent tool for seats (sonnet, one agent per reference, 3 then 2).
- **Panel from `pick_panel.py`** (10 seats offered; 5 seated, lean): Gombrich, Nietzsche (dotted pair), Shklovsky, Sontag, Cairo (measurement). Unseated: Wölfflin, Venturi, Marinetti, Ortega, Mace. Override reason: lean cost; Mace is the gap for an accessibility seat (the Mobile Floor was measured by script instead).
- **Seed anchors (labels from the graph):** Stance "Beauty (Stefan Sagmeister, Jessica Walsh)"; Rules "The Elements of Typographic Style (Robert Bringhurst)", "Interaction of Color (Josef Albers)", "WCAG 2.2 Contrast and Perceivability (W3C)"; Breakers "Manifesto of Surrealism (André Breton)", "Complexity and Contradiction in Architecture (Robert Venturi)"; Dotted counterpoint: Breton -.-> "The Art of Looking Sideways (Alan Fletcher)" ("juxtaposition echoed in").
- **Palette source:** the playhouse itself (mahogany, burgundy velvet, gilt, parchment, candle). Hues per character, bright on dark and deep on parchment.
- **Hosting:** root + inner `vercel.json`, `fluid.json`, root redirect, root-anchored `.vercelignore`, absolute `og:image` (checked by `_src/tools/check_hosting.mjs`).
- **Single-screen justification:** a game is one screen by nature; the title screen carries the signature figure (the stage with the candle).

### Frontier
| Candidate | Reached via | From anchor | Status |
|---|---|---|---|
| Choice tray hides the verse | R1 Gombrich F1, Sontag F1 | Elements of Typographic Style | TAKEN (M5) |
| Per-scene stage art, merge shown in Reckoning | R1 Nietzsche F1, Sontag F2 | Complexity and Contradiction | DEFERRED (out of bound) |
| Break the stage grammar once (code bleeds into verse) | R1 Shklovsky F1 | Manifesto of Surrealism -.-> Looking Sideways | OPEN |
| Player edits a token of `transmute` | R1 Shklovsky F3 | Manifesto of Surrealism | OPEN |
| Raw source first, teaching bullets on request | R1 Shklovsky F2 | Manifesto of Surrealism | OPEN |
| Sanity warps type and panels; bell shakes UI; one broken-metre ending passage | R1 Nietzsche F2/F4/F5 | Complexity and Contradiction | OPEN |
| Title overprints moon and curtain scallop | R1 Gombrich F2 | Interaction of Color | OPEN (judged deliberate layering, not measured) |
| Demote Ledger numerals | R1 Sontag F4 | Beauty | DEFERRED (design choice: master prompt asks for visible stats) |
| Act II to V, PyTorch milestone | master prompt | n/a | OPEN (out of scope for the slice) |

## 2. Decision Records (written after the build; see header)
**M1 Engine and content split** (KEEP). Depends on none. Anchors: Rule "The Elements of Typographic Style" (the page is set as a manuscript); Stance "Beauty". Intent: pure ES modules, JSON content, so the verse is data and the engine can be tested in Node. Formal argument: a branching play is a graph; a graph is validated, not eyeballed. Rejected: framework SPA (needs a build, breaks the Shadw no-build contract); one big HTML file (untestable). Consequence: a validator and 14 tests exist. Fence: none broken. Frontier effect: code lab, validator. Reception dial: not used.
**M2 Palette from the playhouse** (KEEP). Anchors: Rule "Interaction of Color (Josef Albers)", Rule "WCAG 2.2 Contrast and Perceivability (W3C)". Intent: each character keeps one hue everywhere, bright on dark, deep on parchment. Rejected: house palette of paper/ink/one accent; one hue ramp. Measured: see 2g table.
**M3 Code lab as the mechanic** (BREAK). Anchors: Breaker "Manifesto of Surrealism (André Breton)"; dotted counterpoint "The Art of Looking Sideways (Alan Fletcher)". Intent: the player *speaks to* a real function, shown verbatim and run verbatim; the verse and the code are one scene. Fence: the rule broken is "game text is prose"; it exists so the player reads fiction, and the break works only if the code reads as fiction too. Rejected: running player-written code (unsafe, out of MVP scope); a fake animation (dishonest). Consequence: Shklovsky says it is still a menu (F3); true, see Frontier. Dotted edge Breton -.-> Fletcher: **applied** in the juxtaposition of code beside verse; the stronger form is OPEN.
**M4 Stage as SVG with one candle constant** (KEEP). Anchor: Breaker "Complexity and Contradiction in Architecture (Robert Venturi)" (rejected as a driver, kept as a counter-pressure). Intent: one recurring figure, per-character hue rims. Gombrich F4 praises the candle; Nietzsche and Sontag say the art repeats across scenes.
**M5 Reading tray (ADAPT after R1)**. Depends on M4. Intent: the choice tray covered the verse (3 of 5 seats). Change: stage row 36% to 30% min 170px, tray max-height 60% to 46%, buttons 48px to 46px min with 6px padding, bottom fade on the scroll region so a cut line is a visible scroll, stage crop centre 205 to 188 so heads are not clipped. Measured after: choice buttons >=44px (floor probe, 0 failures); balcony scene at 1280x800 shows the whole Stranger couplet above the tray (screenshot `docs/screens/d-balcony.png`); computed `mask-image` confirmed applied. Applied, not re-judged.

## 3. Panel Report, WHOLE, round R1 (artifact: `_src/panel/R1/shots/*.png`, `evidence.md`; verdict files in `_src/panel/R1/verdicts/`)
| Critic | Anchor | Observed | Verdict |
|---|---|---|---|
| Gombrich | The Sense of Order | tray clips the verse (d-balcony, m-balcony); title letters overprint moon and scallop (title-d); gilt module and candle are consistent | OBJECT |
| Nietzsche | Birth of Tragedy | art near-identical in masks, reckoning and end; bell small; Sanity is a tidy meter; verse never breaks metre | OBJECT |
| Shklovsky | Art as Technique | smoothness dominant; code scene explained before bewilderment; one fixed function | OBJECT |
| Sontag | Against Interpretation | tray covers verse; stage same in every scene, merge in Reckoning not drawn; Ledger turns encounter into statistics; title confirmed complete | OBJECT |
| Cairo | How Charts Lie | README linked missing DESIGN-LOG; floor and colour figures had no committed script; drowned-ending playout assertion weaker than it reads | OBJECT |
Andon pulled: none formally; the tray objection was raised by three seats independently.

#### Resolutions, round R1
| Finding | Resolution |
|---|---|
| Gombrich + Sontag: tray covers verse | ADAPT (M5), measured, applied not re-judged |
| Gombrich: title overprints moon and curtain | DEFERRED: layering is intended; not measured as harm; OPEN |
| Gombrich: code-lab top bar clipped (d-code) | OVERRULE (premise refuted: d-code screenshot is captured mid-scroll of `.ms-scroll`; the bar is the first child and scrolls into view; not re-measured after M5, fade added) |
| Nietzsche + Sontag: stage art same each scene | DEFERRED: needs new scene art; out of the bounded run |
| Nietzsche: bell/Sanity do not break the frame; verse never breaks metre | DEFERRED: OPEN, resume point |
| Nietzsche + Shklovsky: evidence measures order, not rupture | OVERRULE in part: no instrument for rupture exists; the Frontier carries the claim as judgment, not measurement |
| Shklovsky: break stage grammar once; raw source first; edit one token | DEFERRED: OPEN (largest ambition left) |
| Sontag: Ledger turns encounter into statistics | DEFERRED: the master prompt specifies visible attributes |
| Cairo: README links missing log | ADAPT: this file exists |
| Cairo: floor and colour figures not reproducible | ADAPT: `_src/tools/floor.mjs`, `_src/tools/palette.py` (now reads `site/css/style.css` directly) committed |
| Cairo: playout test force-adds `call_drowned` | ADAPT: stated here: the random playout proves 4 endings by chance; `call_drowned` is proven only by the scripted path test |
| Cairo: "one hidden ending" unverified | OVERRULE (premise refuted: `site/content/act1.json:1734` `"hidden": true` on `call_unwritten`) |
| Cairo: only 7 of 16 screenshots in docs | ADAPT: 16 final screenshots now in `docs/screens/` |

## 4. Anchor Ledger
| Anchor | Role | Status | Evidence / note |
|---|---|---|---|
| Beauty (Stefan Sagmeister, Jessica Walsh) | Stance | KEEP | survived Sontag F4 (numerals as statistics) |
| The Elements of Typographic Style (Robert Bringhurst) | Rule | KEEP (ADAPT in M5) | survived the tray objection only after M5 |
| Interaction of Color (Josef Albers) | Rule | KEEP | palette measured; survived Gombrich F2 (deferred) |
| WCAG 2.2 Contrast and Perceivability (W3C) | Rule | KEEP | all text pairs >=4.74:1 (fool, deep on parchment) |
| Manifesto of Surrealism (André Breton) | Breaker | KEEP, under-pushed | Shklovsky F1-F3 say the break is too polite |
| Complexity and Contradiction in Architecture (Robert Venturi) | Breaker | KEEP | contested by Nietzsche F1 |
| The Art of Looking Sideways (Alan Fletcher) | Dotted counterpoint | applied (weakly) | juxtaposition of code and verse |

```mermaid
graph LR
 beauty[Beauty] --> bring[Bringhurst]
 beauty --> albers[Albers]
 beauty --> wcag[WCAG 2.2]
 beauty --> breton[Breton]
 beauty --> venturi[Venturi]
 breton -.-> fletcher[Looking Sideways]
 class beauty,bring,albers,wcag,breton,venturi,fletcher visited
 class bring adapted
 class beauty,albers,wcag,venturi kept
```

## 5. Step 2g: final-state re-measure (after the last edit to `site/`)
| Printed figure | Reproduced by | Final value | Result |
|---|---|---|---|
| 16 scenes, 5 endings, 16 reachable | `node _src/tools/validate.mjs` | 16 / 5 / 16 | reproducible |
| 14 engine tests | `node --test _src/tests/engine.test.mjs` | 14 pass, 0 fail | reproducible |
| min dE76 42.3 (dark), 35.8 (parchment) | `python3 _src/tools/palette.py` | 42.3, 35.8 | reproducible (earlier committed copy of the script had stale hex; fixed) |
| deep hues >=4.7:1; fool 4.74 | same | 4.74 to 10.94 | reproducible |
| 0 targets <44px, 0 text <12px, 0 sideways scroll | `node _src/tools/floor.mjs <node_modules path>` at 390x844, 375x812, 1280x800 | 0 / 0 / 0 over title, scene, lab, side sheet, settings | reproducible, after M5 |
| keyboard-only play reaches an ending; probe fails on a planted 20px button | `node _src/tools/e2e.mjs http://127.0.0.1:8030 <node_modules path>` | "The Candle Kept"; probe caught | reproducible, after M5 |
| Hosting files agree | `node _src/tools/check_hosting.mjs` | passed | reproducible |
Not measured: audio by ear; browsers other than Chromium; first-screen bytes (no network measurement was taken).

## 6. Stop test
- S1 Frontier no OPEN items: **not met** (6 OPEN).
- S2 every required critic PASS: **not met** (all five OBJECT; fixes after R1 are measured, not re-judged).
- S3 saturation: **not met** (one round only).
- S4 ambition push: **not met**. M5 changed rendered layout (measured), but the boldest Breaker (M3) was not escalated.
- S5 dotted edges: Breton -.-> Fletcher applied weakly; stronger form OPEN.
**The run is incomplete under the bound.** Resume: reconvene Shklovsky, Nietzsche, Sontag, Gombrich at `full` on the state after the Frontier's top three items; add Mace.

## 7. Double loop
The panel (lean, no Mace, no accessibility seat) and the evidence file both over-weighted legibility: four of five seats measured or praised order, so rupture, the thing the master prompt asks of a play, had no instrument and was left as judgment. Graph amendment: add a Breaker node for diegetic code (code as in-world text) and seat Mace at R0 for any interactive artifact.

## 8. Compliance Check
- [x] Tooling inventory (above) - [x] Mode stated - [x] Panel from `pick_panel.py`, briefed from `seats/` files, bound stated
- [x] Seed with exact labels and a dotted counterpoint; living Frontier - [x] Run type Full; no freeze
- [x] Mobile Floor measured at the final state with `floor.mjs`, not the DADA `check_floor.py` (not run; honest deviation)
- [x] Shadw/Vercel files, checked - [x] Palette from topic, dE >=30, contrast measured
- [ ] Landing is one graphic summarizing every topic: a game, the title screen's stage is the figure; measured complete at 3 sizes
- [x] BREAK move taken (M3) - [ ] Decision Record **before** each move (written after) - [x] Panel Report, resolutions tabulated
- [ ] WHOLE rounds to S2/S3 (one round) - [x] 2g table - [x] Double-loop - [ ] Ledger import (not run)
- Spend: lean, 5 seats, sonnet, 1 round, fixes applied not re-judged. Relaxed: seat count, rounds, decision-record order, `check_floor.py`.

---
# Run continuation: R2 (user: "continue the run with Mace and the open frontier")
Cost setting for R2: **full** for the seats that sit (Mace added; Gombrich, Nietzsche, Shklovsky, Sontag, Cairo re-seated on the changed state). Decision Records M6 to M10 below were written **before** the moves were built.

## Move M6: Stage art per scene, the Reckoning merge  (KEEP-THE-RULE for the frame, BREAK for the content)
Depends on: M4. Anchors: Breaker "Complexity and Contradiction in Architecture (Robert Venturi)"; Rule "Interaction of Color (Josef Albers)". Intent: stop the climax looking like the opening (Nietzsche F1, Sontag F2). Reckoning draws the Prompter and the Stranger as one figure under two halos; endings each get their own picture: a full house with the lights up (kept, shared), a black house (snuffed), floodwater on the boards (drowned), a torn gilt frame (unwritten). Formal argument: the picture must carry the scene's turn, or the stage is wallpaper. Alternatives rejected: per-scene bespoke illustration (cost, out of scope); a CSS filter on one picture (same drawing, wrong colour: does not change what is drawn). Consequence: SVG grows; each new element must not clip heads at the 30% stage row. Fence: the frame is a rule that holds in every scene so far; breaking it once, in the hidden ending, is the only place it means anything. Frontier effect: a figure-level test that the endings' SVGs differ. Reception dial: not used.

## Move M7: Raw source first, the teaching on request  (BREAK)
Depends on: M3. Anchors: Breaker "Manifesto of Surrealism (André Breton)"; counterpoint "The Art of Looking Sideways (Alan Fletcher)". Intent: the player meets the unexplained function and its answer first (Shklovsky F2); the three explaining lines appear only when asked. Rejected: removing the teaching (the master prompt wants code to be learnt); a tooltip per token (hover only, fails the Mobile Floor). Consequence: one more tap for learners. Fence: the rule broken is "explain before you confound"; it exists so the player is not lost, and the button keeps the explanation one tap away.

## Move M8: Lay a hand on the formula (tamper)  (BREAK, S4 candidate)
Depends on: M3, M7. Anchors: Breaker "Manifesto of Surrealism (André Breton)" pushed; dotted edge Breton -.-> "The Art of Looking Sideways (Alan Fletcher)" applied: the verse answers in the code's own voice. Intent: the player changes one mark of the real function and watches the real engine answer or fail (Shklovsky F3). Safety: the player picks from marks the game ships (`===`, `=`, `!==`, and one broken form); the engine builds the source by replacing that one token and runs it with the same strict-mode `Function` as the shipped source; no typed text is ever executed. The broken form shows the engine's own SyntaxError. Rejected: a free text box (executes player code, out of MVP safety); a simulated error message (dishonest). Consequence: the sandbox note must still be true; first tamper sets flag `tampered` (carried to later acts) and one point of Knowledge. Fence: "the game never lets you break the game"; the break happens inside a sandbox the game built. Frontier effect: a validator rule and tests for the whitelist.

## Move M9: Code bleeds into the verse  (BREAK)
Depends on: M8. Anchors: Breaker "Manifesto of Surrealism (André Breton)". Intent: after a tamper the Alchemist's answer is set in a monospaced, unthemed, square block outside the manuscript's typography (Shklovsky F1): the stage grammar broken once. Contrast measured (>=7:1), text >=12px. Rejected: red error colour (reads as a UI alert, not a break). Fence: the manuscript style is the rule; this is the only place it is abandoned.

## Move M10: The house loses its composure  (BREAK)
Depends on: M4. Anchors: Breaker "Complexity and Contradiction in Architecture (Robert Venturi)"; Stance "Beauty (Stefan Sagmeister, Jessica Walsh)". Intent (Nietzsche F2, F4, F5): (a) the bell scene tolls the UI thirteen times (a 2px sway, off under reduced motion and the in-game Animation switch); (b) at Sanity <=4 the manuscript lines carry a ghost shadow and the Ledger's Sanity bar frays (dashed pips), at <=2 the lines also skew by 0.4 degrees; no animation, so it is a state not an effect; (c) the three ordinary curtain calls each end on one broken-metre passage (a prompter's line that stops mid-foot). Rejected: scrambling letters (fails Inclusion: unreadable to a screen reader and to Mace's seat); hiding the numerals (hides information the player needs). Consequence: legibility is traded for atmosphere only at the cost of a measured floor: contrast and size must hold at Sanity 1. Fence: the rule that the page stays readable is a floor, not a style; the effect is capped by it.

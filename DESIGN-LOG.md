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
Depends on: M3, M7. Anchors: Breaker "Manifesto of Surrealism (André Breton)" pushed; dotted edge Breton -.-> "The Art of Looking Sideways (Alan Fletcher)" applied: the verse answers in the code's own voice. Intent: the player changes one mark of the real function and watches the real engine answer or fail (Shklovsky F3). Safety: the player picks from marks the game ships (`===`, `=`, `!==`, and one broken form); the engine builds the source by replacing that one token and runs it with the same strict-mode `Function` as the shipped source; no typed text is ever executed. The broken form shows the engine's own SyntaxError. Rejected: a free text box (executes player code, out of MVP safety); a simulated error message (dishonest). Consequence: the sandbox note must still be true; the first tamper of the game sets flag `tampered` (carried to later acts) and pays one point of Knowledge, once per game (Cairo R2 found it paid once per mark, up to four; fixed and tested). Fence: "the game never lets you break the game"; the break happens inside a sandbox the game built. Frontier effect: a validator rule and tests for the whitelist.

## Move M9: Code bleeds into the verse  (BREAK)
Depends on: M8. Anchors: Breaker "Manifesto of Surrealism (André Breton)". Intent: after a tamper the Alchemist's answer is set in a monospaced, unthemed, square block outside the manuscript's typography (Shklovsky F1): the stage grammar broken once. Contrast measured (>=7:1), text >=12px. Rejected: red error colour (reads as a UI alert, not a break). Fence: the manuscript style is the rule; this is the only place it is abandoned.

## Move M10: The house loses its composure  (BREAK)
Depends on: M4. Anchors: Breaker "Complexity and Contradiction in Architecture (Robert Venturi)"; Stance "Beauty (Stefan Sagmeister, Jessica Walsh)". Intent (Nietzsche F2, F4, F5): (a) the bell scene tolls the UI thirteen times (a 2px sway, off under reduced motion and the in-game Animation switch); (b) at Sanity <=4 the manuscript lines carry a ghost shadow and the Ledger's Sanity bar frays (dashed pips), at <=2 the lines also skew (odd lines -2.4, even lines +1.8 degrees, set after Sontag, Nietzsche and Gombrich could not see the first 1.2 degree skew) and the stage art tilts 1.4 degrees; no animation, so it is a state not an effect; (c) the three ordinary curtain calls each end on one broken-metre passage (a prompter's line that stops mid-foot). Rejected: scrambling letters (fails Inclusion: unreadable to a screen reader and to Mace's seat); hiding the numerals (hides information the player needs). Consequence: legibility is traded for atmosphere only at the cost of a measured floor: contrast and size must hold at Sanity 1. Fence: the rule that the page stays readable is a floor, not a style; the effect is capped by it.

## Panel Report, WHOLE, round R2 (artifact: `_src/panel/R2/shots/*.png`, `_src/panel/R2/evidence.md`; verdicts in `_src/panel/R2/verdicts/`)
Seats: Mace (new), Gombrich, Nietzsche, Shklovsky, Sontag, Cairo; sonnet, one agent each, at most three at a time, 200 to 250 words.
| Critic | Anchor | Observed in the work | Verdict |
|---|---|---|---|
| Mace | Universal design (Mace) | lab focus ring burgundy on dark green about 1.3:1; focus dropped to body after every lab action; no forced-colors rule so every pip reads empty; 44px targets and reduced motion pass; frayed pips have a real second channel | OBJECT |
| Gombrich | The Sense of Order | tray resolved; lab bar resolved; title still overprints the moon; moon cut at the stage's top edge; audience row sliced at the right frame edge; fused figure and hatched pips work | OBJECT |
| Nietzsche | Birth of Tragedy | climax art partly resolved; bell sway timid; Sanity still a tidy meter, art stays composed at Sanity 1; stumble only in last beats; the black SyntaxError block is the one true rupture | OBJECT |
| Shklovsky | Art as Technique | raw source first resolved; tamper alters the real function but is a menu of four; tamper gated behind one honest run; aria-labels gloss each mark in friendly prose; manuscript layout never breaks | OBJECT |
| Sontag | Against Interpretation | tray resolved; Reckoning merge resolved; endings differ (only kept seen); Ledger still a scoreboard; low-Sanity effect nearly invisible; "not yet seen" list teaches collecting; mobile lab block notch | OBJECT |
| Cairo | How Charts Lie | sway, whitelist, sandbox, contrast 15.84 and 10.51 reproduced; tamper payout was once per mark not once; M10 skew figure stale; README test count stale; save load checks only version and scene | OBJECT |
Andon: none formally; the invisible low-Sanity effect was raised by three seats independently (Sontag, Nietzsche, Gombrich).

#### Resolutions, round R2
| Finding | Resolution |
|---|---|
| Mace: focus ring invisible in the lab | ADAPT: `.lab :focus-visible` 3px gold; measured by `a11y.mjs`: rgb(240,185,58) on rgb(15,27,24) = 9.83:1 |
| Mace: focus lost after each lab action; unreliable live region | ADAPT: the focused control is found again by its data attribute or id after render; results are announced once through a persistent `#sr` status region; `#page` is `aria-live=off` while in the lab; measured by `a11y.mjs`, which fails on the build before the fix (4 focus assertions fail there) |
| Mace: no forced-colors rule; pressed chip by colour only; progress bar has no role | ADAPT: `forced-colors` rule (CanvasText fills), a check glyph on a pressed chip, `role=img` on the progress diamonds; measured under `forcedColors: active`: filled pip rgb(0,0,0) vs canvas rgb(255,255,255). Not run under a real screen reader |
| Gombrich: title overprints the moon | ADAPT: title moon moved to x=245 (spec `moonX`), clear of the letters in `docs/screens/title-d.png` |
| Gombrich: moon cut at the top of the stage; audience sliced at the frame edge | ADAPT: moon lowered 34 units; odd audience rows end on 8 whole figures; looked at in `d-lowsanity` and `r2-d-kept` |
| Gombrich: skew not visible | ADAPT with Sontag/Nietzsche: stronger skew, ghost shadow 2px, stage tilt at Sanity <=2; seen in `r2-d-lowsanity.png`; legibility floor not re-measured under the shadow |
| Nietzsche + Sontag: Sanity still a tidy meter; art composed at Sanity 1 | ADAPT (partly): stage tilt and line stagger added; the meter itself stays (master prompt asks for visible attributes); DEFERRED beyond that |
| Nietzsche: bell sway timid | DEFERRED: 2px is a deliberate cap for the Inclusion floor; Mace verified reduced motion; a stronger toll needs a seat verdict on safety |
| Nietzsche: stumble only in last beats; echo the black block at the climax | ADAPT (partly): Reckoning gets a black "the formula" beat when `tampered`; the stumble remains in the final beats; DEFERRED: an earlier stumble |
| Shklovsky: manuscript layout never breaks (F1, F6) | DEFERRED: OPEN, the largest ambition left |
| Shklovsky: tamper gated behind one honest run | DEFERRED: the honest run is the control the tamper is read against; revisit with a seat |
| Shklovsky: aria-label glosses each mark | ADAPT: aria-label is now "Change the mark to <mark>"; the gloss text is no longer announced |
| Sontag: Ledger reads as a scoreboard | DEFERRED (second time): design choice from the master prompt |
| Sontag: "not yet seen / ???" teaches collecting | ADAPT: unseen endings are no longer listed; only the count and the seen titles remain |
| Sontag: mobile lab block stops short of the right edge | ADAPT: found as a horizontally scrolled `.ms-scroll` (a `min-content` fieldset plus `scrollIntoView`); `.lab fieldset{min-width:0}` and `.ms-scroll{overflow-x:hidden}`; `r2probe.mjs` now measures `.ms-scroll` scrollWidth minus clientWidth: 0 at both sizes |
| Cairo: tamper payout once per mark | ADAPT: payout keyed once per game; test asserts four marks give +1 Knowledge in total |
| Cairo: M10 skew figure stale; README says 14 tests | ADAPT: both corrected |
| Cairo: "five distinct ending drawings" compares strings | OVERRULE in part (premise partly right): the test also asserts which ending draws which element (torn frame only in the hidden ending, floodwater only in the drowned ending); no pixel comparison was done |
| Cairo: load checks only version and scene | DEFERRED: a malformed but versioned save is not validated; recorded in the Frontier |
Fixes after R2 are **applied, not re-judged**.

## Frontier after R2
| Candidate | Status |
|---|---|
| Break the manuscript's own layout once (Shklovsky F1, F6) | OPEN |
| Surface the tamper earlier than the first honest run (Shklovsky F4) | DEFERRED (reasoned) |
| Earlier stumble in the verse; a stronger bell (Nietzsche) | OPEN |
| Ledger as phrases, not bars (Sontag F4, twice) | DEFERRED (master prompt) |
| Validate a loaded save beyond version and scene (Cairo) | OPEN |
| A real screen-reader pass; non-Chromium browsers; the bell by ear | OPEN (needs a person or another browser) |
| Per-scene art for the other scenes, Astronomer in Reckoning | OPEN |
| Acts II to V, PyTorch milestone | OPEN (out of scope for the slice) |

## Anchor Ledger, R2 update
| Anchor | Status | Evidence |
|---|---|---|
| Manifesto of Surrealism (André Breton) | KEEP, pushed (M8, M9) | survived Shklovsky F3 (still a menu): the engine's real SyntaxError is the strongest moment (Nietzsche F3) |
| The Art of Looking Sideways (Alan Fletcher) | applied (M9) | the formula answers in a black block beside the verse |
| Complexity and Contradiction in Architecture (Robert Venturi) | KEEP | Nietzsche says still too tidy; art per scene added (M6) |
| WCAG 2.2 Contrast and Perceivability (W3C) | KEEP | Mace F1 (focus ring) fixed; F3 (forced colours) fixed |
| The Elements of Typographic Style (Robert Bringhurst) | KEEP | Sontag F2 and Cairo untouched; low-Sanity skew tested against the legibility floor only by eye |
| Interaction of Color (Josef Albers) | KEEP | no hue edited in R2; palette.py unchanged |
| Beauty (Stefan Sagmeister, Jessica Walsh) | KEEP | survived Sontag F4 for the second time |

## 2g, final-state re-measure of the figures this artifact prints (after the last edit to `site/`)
| Printed figure | Reproduced by | Value | Result |
|---|---|---|---|
| 16 scenes, 5 endings, 16 reachable | `node _src/tools/validate.mjs` | 16 / 5 / 16, valid | reproducible |
| 19 engine tests | `node --test _src/tests/engine.test.mjs` | 19 pass, 0 fail | reproducible |
| dE76 42.3 and 35.8; deep hues >=4.74 | `python3 _src/tools/palette.py` | 42.3, 35.8, 4.74 | reproducible |
| 15.84:1 and 10.51:1 (the black formula block) | the same `cr()` on #A7F0BD and #7FC796 against #000000 | 15.84, 10.51 | reproducible (Cairo recomputed) |
| 0 targets <44px, 0 text <12px, 0 sideways scroll, 3 sizes | `floor.mjs`; `r2probe.mjs` (lab, tamper, broken, Sanity 1, reckoning, ending, at 1280x800 and 390x844) | 0 / 0 / 0 and inner scroll 0 | reproducible. One caveat: `floor.mjs` reports a 1px element right-edge overflow in the first scene at 390 wide while the 3 s opening sway runs; `scrollWidth` is 0 (clipped) |
| the bell sways 13 times and not under reduced motion | `node _src/tools/toll.mjs <node_modules>` | animation `toll`, 13 iterations, sideways 0; reduced: `none` | reproducible |
| keyboard focus stays, results announced once, ring 9.83:1, forced-colours pips, pressed glyph | `node _src/tools/a11y.mjs <saves dir> <node_modules>` | 10 of 10 ok; 4 fail on the pre-fix build | reproducible |
| keyboard-only play reaches an ending | `e2e.mjs http://127.0.0.1:8030 <node_modules>` | "The Candle Kept" | reproducible |
Not measured: contrast of the manuscript under the low-Sanity shadow; real screen readers; Firefox and Safari; the bell's sound by ear; first-screen bytes.

## Stop test after R2
- S1: **not met** (OPEN items above).
- S2: **not met**: all six seats objected in R2; the fixes in this section were applied after the round and are not re-judged.
- S3: **not met** (no quiet round).
- S4: the boldest Breaker (M8, the tamper) was pushed: it is now the one moment every seat names as a rupture; measured delta: Cairo and Nietzsche both name the real SyntaxError block; the intended lever for "layout rupture" was inert in R2 (Shklovsky F1 and F6 still stand), so S4 is met for the code lab and open for the page.
- S5: Breton -.-> Fletcher applied (M9).
**The run is still incomplete.** Resume: reconvene all six seats at `full` on this state (R3), with the Frontier's first three rows as the targets.

## Double loop, R2
Mace's seat found four real defects that five style seats and my own probes had walked past (focus colour, focus loss, forced colours, a horizontally scrolled inner container), which confirms the R1 double-loop amendment: seat Mace at R0. The graph amendment holds: add a Breaker node for diegetic code. New amendment: the probes measured the document, not each inner scroll container; every artifact with its own scroll region needs that region measured.

## Compliance Check, R2 additions
- [x] Decision Records M6 to M10 written before the moves (this time) - [x] Mace seated - [x] Panel Report, resolutions tabulated, post-round fixes marked "applied, not re-judged"
- [x] 2g table, after the last edit - [ ] S2, S3 (not met) - [ ] Ledger import (not run)
- Spend: full seats, sonnet, 6 agents, 1 round (R2). Relaxed: R3 not convened.

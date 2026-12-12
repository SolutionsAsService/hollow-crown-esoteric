# Critic: Evidence (Cairo), R2

- Anchor used: Cairo, How Charts Lie: a printed figure must be reproducible by the reader; a stated limit must match the code.
- Observed: I ran validate (16/5/16/33), engine tests (18 pass, 0 fail) and palette.py. Using its cr(), #A7F0BD on #000 = 15.84:1 and #7FC796 on #000 = 10.51:1; both match the evidence file.

Findings
1. [claim] TRUE: sway is 13 iterations, 2px (style.css:215-216); reduced motion gives animation none (style.css:184) and the in-game switch does too (:183); overflow-x clip is at :226.
2. [claim] TRUE: the contrast figures, 18 tests, and 16 existing R2 shots (all listed files exist).
3. [defect] FALSE "pays out once": game.js:104 keys the tamper payout by mark (`tamper:`+markId), so each of the four marks pays +1 Knowledge, up to 4. engine.test.mjs:164-171 only repeats one mark, then never checks Knowledge after `broken`. DESIGN-LOG M8 ("one point of Knowledge") and the evidence ("once") are untrue. Honest runs pay once per element/intention pair (game.js:92-94), a different rule.
4. [claim] TRUE: nothing typed is executed. Function() is called only at codelab.js:17 and :63, and :63 receives only src from tamperedSource, a fixed whitelist (:45-57) enforced at game.js:100. No input or textarea exists.
5. [claim] TRUE for "five distinct ending drawings" as SVG strings (engine.test.mjs:176-178); this proves difference of markup, not of picture. Hand-viewing shots is outside this seat.
6. [defect] DESIGN-LOG M10 says skew 0.4 degrees; the code is 1.2 (style.css:212); the evidence file says 1.2. The log is stale.
7. [defect] README.md:32 says "14 engine tests"; there are 18. The README lists screenshots that exist (docs/screens/*.png all present).
8. [claim] Save round trip: engine.test.mjs:134 covers it, and the tamper flag survives. load (game.js:116) checks only version and scene, so "corrupt save refused" is narrower than it reads.
9. [premise] Not measured by anyone, as the evidence admits: contrast under the ghost shadow at Sanity<=2, screen readers, non-Chromium.

Verdict: OBJECT

Requested change
- F3: pay once on the `tampered` flag, not per mark; add an assertion across all four marks. Otherwise fix the wording in the log and evidence.
- F6: change the log to 1.2.
- F7: change the README to 18.
- F8: say "version and scene checked" or validate more.

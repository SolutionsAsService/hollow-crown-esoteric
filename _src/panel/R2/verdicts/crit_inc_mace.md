# Critic: Inclusion (Mace), R2

- **Anchor used:** Principles of Universal Design (Mace et al.): Perceptible Information, Tolerance for Error.
- **Observed:** Real Tab, 1280x800, `?pace=page&seed=7`, lectern save; forced-colors and reduced-motion emulated.
- **Findings:**
- F1 [defect] `.ms :focus-visible{outline-color:#5E1424}` lands on the lab panel (rgb 15,27,24): 1.3:1; the ring on `wisdom` is nearly invisible. Title, Settings and scene choices are fine.
- F2 [defect] `render()` rebuilds the DOM: after a chip, `#run`, `#ask` or `.mark`, `activeElement` is BODY. The keyboard user loses place each press; `.tamper-out` role=status is re-created inside `#page` aria-live, so announcement is unreliable. I did not run a reader.
- F3 [defect] Forced-colors: `.pips i.on` and `.pip.on` fills vanish, so Ledger and progress pips all read empty (the numeral survives; the progress `aria-label` is on a role-less div). Pressed chips differ by colour only, in every mode. No `forced-colors` rule exists.
- F4 [claim] 2.5.8 passes by size: 12 lab targets, >=44px high, 48px minimum width, 8px gaps.
- F5 [claim] Reduced motion kills `toll` (2px, 13 iterations) and transitions; Sanity effects are static. Frayed pips keep dashed borders, a real second channel.
- F6 [claim] Character names carry text beside hue.
- **Verdict:** OBJECT
- **Requested change:**
- F1: gold or double ring inside the lab.
- F2: restore focus to the same `data-*` control after render; one persistent live region.
- F3: `@media (forced-colors:active){.pips i.on,.pip.on{background:CanvasText}}`; add a glyph or underline to pressed chips; `role=img` on progress.

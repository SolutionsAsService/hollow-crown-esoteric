# Carry-forward (facts this run measured)
- A CSS grid item in a `1fr` track overflows sideways unless the track is `minmax(0,1fr)` and the item has `min-width:0` (mobile scroll width fell to 0 after both).
- A `viewBox` with `preserveAspectRatio` `slice` crops the SVG on the axis that overflows: vertical crop centre must be chosen per art (205 clipped the balcony head, 188 did not).
- `mask-image` on the scroll region turns a clipped last line into a visible scroll cue (computed value confirmed); a clip with no cue reads as a defect to three of five seats.
- A printed palette figure is only reproducible if the script reads the stylesheet; a hand-copied hex table went stale once (prompter, fool).
- A random-playout test cannot prove an ending that needs 4 of 5 specific choices; use a scripted path.
- Playwright run from a scratch script needs `createRequire(<npm root -g>/)`.

# Sketch-only story artwork

Selected December 1; verification completed December 2, 2026.

Jeff approved removing the later narrative illustrations and all in-story animation,
keeping only polished work based on his and Ollie's drawings. He explicitly excluded
the doors and intro pages from this change.

## Reader selection

- The Can Opener: original scene 005 header blueprint, plus six inserts: four bot
  designs at five introduction points and the surveillance drone in scene 054.
- The Summoned Mage: Elliana in scene 005, Honey in scene 037, syphon in scene 040.
- Space Walker: Aster and Percy in scene 006; cargo robot in scene 023; core and
  maintenance robot in scene 032; four ship designs at seven route-aware points.
- Total: 21 inserts plus the existing header blueprint, using 18 distinct drawings.
- 66 previous placements retired. Nine existing sketch-derived approved masters
  newly exported to WebP and inserted. No new imagery was generated.

`provenance.json` maps every insert's app asset to its approved master and original
photograph. `previous-story-artwork.json` preserves all 78 former placements for
reference/recovery. Source masters and old app assets were not deleted. Unreferenced
assets still occupy bundle space; this change reduces reading interruptions, not
application download size. The nine new WebP copies total 2,989,052 bytes (2.85 MiB).

See [SKETCH_IDEAS.md](SKETCH_IDEAS.md) for optional future subjects and omissions.
The Can Opener's existing header blueprint stays at its authored location. Library
art, door motion, welcome interiors, reading prose and saved-data schemas are unchanged.

## Verification

- `npm run check`: 139 tests pass, story diagnostics have zero errors/warnings,
  production build succeeds. Existing two lint warnings and bundle-size advisory remain.
- `check-sketch-artwork.mjs`: all inserts load, remain reachable and fit the page;
  retired-art saves restore to the correct prose. All three books at 390x844,
  667x375, 568x320 and 1024x768, normal and 225% text: 24 book/layout runs pass.
- `check-illustrated-reader.mjs`: image-load/swipe race and reserved-image proportions
  pass at the same four viewports. Its race fixture now uses scene 036, which is
  long enough to require a next page on iPad after the artwork reduction.
- `check-reader-layout.mjs`: 51 of 54 full-state runs pass, including choices,
  endings, reading controls, saved passages, viewer zoom and rotation. Three failures
  are the same existing settings-panel height issue, one per book, at 568x320 with
  312% system text. Current and pre-change artwork manifests both produce a 47px
  settings scroll body; the runner requires 65px. No layout CSS changed in this batch.
  Follow-up: make settings usable at extreme text sizes on very short landscape screens.
- Visually checked the parchment presentation of Percy on portrait iPhone and
  Elliana on an iPad spread; transparency blends correctly and annotations remain intact.
- All 58 tracked story/Python/draft files match the pre-change SHA-256 snapshot.
  All 314 tracked door/portal/welcome/intro-related files also match it.
- Signed Release iOS build, bundle validation (201 matching assets), and codesign
  verification pass. Jeff's phone was absent from device discovery; Oliver's iPad
  was unavailable. No physical-device installation or touch check is claimed.

Browser runs use isolated fixture state and do not touch adventure saves. Existing
motion component code and its timing unit coverage remain available for future work,
but no reader placement (including the draft-motion path) enables it.

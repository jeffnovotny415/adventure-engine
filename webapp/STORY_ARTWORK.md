# Printed story artwork

## Current selection — December 1, 2026

The reader now uses only static art based on Jeff and Ollie’s original sketches:
6 Can Opener inserts plus its original header blueprint, 3 Summoned Mage inserts,
and 12 Space Walker inserts (including alternative ship-introduction routes).
The library, door animations and welcome/intro artwork are unchanged.

The source-photo/master inventory and retired placement manifest live in
`artwork/sketch-only-2026-12-01/` at the repository root. No assets were deleted.
New optimized copies retain alpha transparency and the existing parchment blend,
enlarged viewer and pinch zoom. Original story files are untouched. Saved image
positions fall back to their stored paragraph when an illustration is retired.

See that folder’s `SKETCH_IDEAS.md` for optional future drawings and deliberate
omissions. The implementation and historical integration notes below describe
the larger set before this selection change.

## Historical integration notes

The reader supports a scene's existing header image plus illustrated inserts between body paragraphs. The Can Opener blueprint remains under its original scene title. The Tech Hero set adds 18 narrative/color-tool drawings and four annotated bot designs at five introduction points (Construction Bot has two alternative introduction routes).

## Placement and content preservation

`src/content/story_artwork.json` is presentation metadata, separate from authored story JSON. Each placement identifies the story, scene, and exact paragraph after which the image appears. `storyArtwork.js` matches that paragraph, allowing the existing hero/world personalization tokens. Missing or ambiguous anchors are omitted rather than guessed. `npm test` reports every stale live-story anchor so it can be reviewed after a content import. All story prose, titles, choices, intros, and IDs remain unchanged.

The unused inactive-tool reference remains in the artwork library; it isn't inserted as an extra story beat. Existing header artwork is preserved.

## Assets and presentation

Approved PNG masters remain under `artwork/`. App assets are full-resolution WebP copies in `public/images/stories/the_can_opener/illustrations/`, encoded with cwebp quality 90, alpha quality 100, and ICC metadata retention. The 22 new files total approximately 9.7 MB and ship inside the offline iOS bundle. Original PNGs are untouched.

Transparent edges and multiply compositing blend artwork into the light reading paper. There is no thumbnail frame or caption strip. Night reading retains the original image colors; the enlarged viewer uses warm paper so dark annotated specs remain legible.

Illustrations stay together across columns and scale to the available page height. Their space is reserved before loading. The enlarged viewer supports two-finger pinch, one-finger panning, double-tap zoom, +/- buttons, Fit image, keyboard +/-/0 and arrow panning, Escape, and an accessible X close button. Browser page zoom remains enabled outside the image manipulation surface. Taps open drawings; horizontal swipes starting on drawings turn pages.

Reading anchors optionally include an illustration ID alongside the existing paragraph/character fallback. This retains an art-only page across reflow, saved progress, and choice undo. Existing text-only saves remain valid. Saved passages resolve art against their exact preserved text.

## Verification

`npm run check` validates code, story graphs, artwork anchors/assets, zoom geometry, and saved-position handling. `test/browser/story-artwork.html` renders real authored scenes without reading or writing adventure saves. See the browser test README for device-size and interaction checks.

Browser automation checks layout and synthetic gestures; actual iPhone/iPad touch arbitration still needs a device pass. The iOS simulator build validates compilation and bundled resources, not physical pinch performance.

Validated September 23, 2026: 120 unit tests passed; story diagnostics reported
zero errors/warnings; production build and iOS simulator build passed. The iOS
bundle check confirmed 123 identical web assets. Chromium checks covered 35
scene/layout combinations (including 225% text), complete image visibility,
viewer pinch and zoom controls, focus restoration, drawing-origin swipes,
image-only anchors across rotation, and continuous reading. All 41 tracked
story/Python/draft files matched their pre-change SHA-256 hashes.

## Summoned Mage integration

Fifteen approved Mage drawings are placed at exact live-story paragraphs, including Bernard and Gilly's introductions and thirteen narrative illustrations. The full-resolution WebP copies retain transparency and add about 9.94 MiB to the offline bundle. PNG masters stay unchanged. Bernard's portrait follows his offered bun, and the seal drawing follows the carved-door description. This avoids revealing their visual details early.

Verification: 105 scene/layout combinations across all fifteen placements, landscape/short phone, tablet, portrait and 225% text passed without clipped or missing drawings. WebKit checks passed for the enlarged viewer, zoom, close, reading-anchor restoration across phone/tablet rotation, and animated swipes. The user also confirmed the prior image-load swipe and spacing fix works on their iPhone. Protected authored sources remain byte-for-byte unchanged.

The optional Playwright runner lives in `scripts/check-illustrated-reader.mjs`, outside Node's automatic `test/` discovery. The unit suite remains runnable without a developer browser installation.

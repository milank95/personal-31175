# care.

## Atmosphere design standard

- One fixed, viewport-sized background; matching top color, no scrolling seams.
- Every built-in theme has a deliberately authored profile: base direction and depths, source positions and count, radius, falloff, hue and intensity. Never recycle a uniform composition or force a light source into every corner.
- Preserve the individual palette and identity; intentionally balance calm space, saturation, legibility, glass surfaces and navigation. Inspect every new theme on both a short and long mobile page, including scroll and theme transitions.
- Inspect the top and bottom at multiple viewport widths, both light and dark. Top color must agree with the web document chrome hint; native iOS chrome requires real-device testing.
- Custom themes derive a stable, palette-specific composition without storing a layout in personal backups. The factory design remains release-owned.
- Use live theme metadata and a transient, full-width opaque 16 CSS px fixed top-edge sample on iOS, requesting a fresh WebKit tint when a theme changes. The sample uses the actual top color of the atmospheric composition, does not intercept touches, and is removed after two paint frames. Coalesce rapid color changes; do not sample on ordinary navigation. The actual choice is stored as the next launch hint. Never force a reload or discard user data just for appearance changes. Native status-bar behavior is undocumented and requires real-device testing. Related public reports: https://bugs.webkit.org/show_bug.cgi?id=325807 and https://github.com/open-webui/open-webui/pull/36024 (follow-ups 36026 and 36455).

## care. 1.2.0
- Gym: separate saved workout library, exercise descriptions, sets and optional notes; one day, several sessions or Rest; draggable weekly blocks, versioned effective dates, day exceptions and daily completion snapshots. No default workout and no live reps or purchases.
- Per-care-area calendar format: AM/PM or all-day, effective date; separate plans retained. Day editor cannot switch to weekly/copy.
- Seven new themes: Shinsuke Takasugi, Kagura, Homura Akemi, 2B, Cyberpunk: Edgerunners, David Martinez, Lucy. 30 factory themes total; each retains its own atmospheric geometry. Optional JetBrains Mono under typography.
- Product research: optional tool/consumable distinction and separate properties; no personal calendar details, no guessed variants, no forced length. Previous data remains readable.
- Curated quote deck: 160 active entries; German paraphrases and explicitly marked scene thoughts. Old fixed selections preserved (mapped by ID, or kept as a user-fixed quote if retired). Standalone reference library distributed separately.
- Same local DB and same hosting path. Back up before replacing the website files. Deploy the contents of this folder at the same origin/path, including hidden .nojekyll. Do not copy private backup files into the public repository. Existing data should stay local; do not clear website data or remove the home-screen app unless necessary. A service-worker update activates after all old tabs close.

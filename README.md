# care.

## Atmosphere design standard

- One fixed, viewport-sized background; matching top color, no scrolling seams.
- Every built-in theme has a deliberately authored profile: base direction and depths, source positions and count, radius, falloff, hue and intensity. Never recycle a uniform composition or force a light source into every corner.
- Preserve the individual palette and identity; intentionally balance calm space, saturation, legibility, glass surfaces and navigation. Inspect every new theme on both a short and long mobile page, including scroll and theme transitions.
- Inspect the top and bottom at multiple viewport widths, both light and dark. Top color must agree with the web document chrome hint; native iOS chrome requires real-device testing.
- Custom themes derive a stable, palette-specific composition without storing a layout in personal backups. The factory design remains release-owned.
- Prefer live theme metadata updates; the optional iOS bridge matches the launch tint if the operating system holds the native color until relaunch. The actual choice is stored as the next launch hint. Never force a reload or discard user data just for appearance changes.

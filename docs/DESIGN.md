# Art direction and implementation

The supplied reference establishes monochrome retro computing, confident typography, bordered windows, and offset shadows. The implementation develops a separate identity: a newspaper masthead, serif editorial copy, a publication strip, section desks, and Inky, an original friendly CRT computer character. It does not copy the reference mascot.

## Tokens

- Ink `#111111`, paper `#F2F2F2`, white `#FFFFFF`, supporting gray `#E5E5E5`, window title bars `#D4D4D4`.
- Bricolage Grotesque for display and UI, Source Serif 4 for editorial text, Space Mono for filenames and supporting metadata.
- Square corners, one-to-two-pixel outlines, three-to-four-pixel offset shadows.
- Real grayscale application captures; clearly labelled diagrams where a screenshot is unavailable.

## Motion prototype

`PageTurnTransition` uses GSAP ScrollTrigger to deform 32 SVG surface strips along a cylindrical paper edge with curvature, surface shading, and a dynamic blurred cast shadow. Scroll position determines the shape without time-based scroll hijacking. Reversing scroll restores the earlier shape. Semantic content stays in ordinary document flow, so direct anchors and long sections remain usable. Cleanup removes triggers; mobile and reduced motion use a static divider.

This is the foundation/prototype stage of the signature motion. It does **not** yet satisfy the final brief for a complete physical sheet turning to expose its printed reverse and reveal the next full page. A subsequent motion pass should extend the mesh across a whole page and validate printed reverse surfaces, interruption, touch, and device frame timing. No 60 FPS claim has been made.

The mascot blinks and waves only while its SVG intersects the viewport; reduced motion disables those loops. React Bits Decrypted Text was verified at https://reactbits.dev/text-animations/decrypted-text and sourced from the official DavidHDev/react-bits repository. It is used sparingly on the terminal phrase. Its source includes Motion. Blur, parallax, and redundant effects were omitted to keep the newspaper readable.

## Accessible interaction

Landmark navigation, a skip link, visible focus, native dialog focus management, native details controls, actual buttons for diagram stages, pressed states for view controls, filter labels, and explicit empty/reset states. No fake contact submission. Email uses mailto and a clipboard button with a failure fallback. No live AI or paid APIs.

## Missing owner inputs

- Real portrait and approved alt text.
- Current availability statement.
- AutoTube implementation evidence or owner-approved capabilities.
- Final production domain for canonical and social URLs.
- Owner review of profile and case-study editorial copy.

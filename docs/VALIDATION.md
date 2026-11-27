# Validation — first working version

26 November 2026. Local Next.js production static export, tested in installed Google Chrome on macOS. Measurements are local lab observations, not deployed field data.

## Completed checks

- `npm run build`: successful static export; homepage, nine project case studies, 404, icon, sitemap and robots output.
- `npm run typecheck`: passed.
- `npm run lint`: passed without warnings.
- `npm run test:e2e`: **9 passed**. Tests cover combined archive filters/reset/grid mode, command palette keyboard access and Escape, agent workflow state, mobile navigation/closing, all nine direct case-study routes, reduced-motion content, reversible paper-edge geometry, direct archive anchors, and two automated axe WCAG A/AA scans.
- axe scans: **zero detected WCAG 2 A/AA and 2.1 A/AA violations** at 390 and 1440 px. This is an automated check, not certification or a substitute for assistive-technology testing.
- Browser inspection at **375, 390, 768, 1024, 1440, and 1920 px**: one H1, nine main sections, document width equal to viewport width, all featured project images decode, no captured runtime or HTTP asset errors.
- Real public app screenshots captured from five accessible frontends with HTTP 200. The desktop and full-page mobile portfolio screenshots are included in this directory.

## Lighthouse mobile

Saved HTML and JSON: `lighthouse-mobile.report.html`, `lighthouse-mobile.report.json`. Standard simulated mobile throttling against the locally served production export; not a Vercel deployment. Repeated after fixing the accessible-name mismatch found by axe.

| Category / metric | Latest observation |
| --- | --- |
| Performance | 99 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |
| First contentful paint | 1.7 s |
| Largest contentful paint | 1.7 s |
| Total blocking time | 0 ms |
| Cumulative layout shift | 0 |
| Speed index | 2.1 s |

An earlier run scored performance 98; lab results vary. These results do not establish real-device scroll performance, field INP, network-independent link health, or usability of the upstream apps. Public screenshots were captured without signing in; their backends were not exercised.

## Known unfinished scope

- The signature effect is a scroll-linked **curved paper-edge prototype**, not the complete full-sheet newspaper turn requested in the final acceptance criteria. Fast/reverse scroll and anchor access are covered for the prototype, but full-sheet printed verso, interruption, and measured real-device frame rate still need a dedicated motion pass.
- Archive discovery paginated all 41 public repository records. Deep source/history/language review of every candidate remains incomplete. Included work is a curated set of 15 records, with nine case studies. Candidate exclusions and evidence are in `INVENTORY.md`.
- Some feature descriptions are PRD-backed or documentation-backed rather than independently reproduced. AutoTube implementation is not public; its advanced orchestration and operational publishing claims are omitted.
- Portrait remains a labelled placeholder. Availability is not claimed. The 700+ problem count is attributed to the supplied profile, not independently verified.
- No real touch-device or screen-reader session was performed. No deployment was performed. No contact form or live paid AI integration is included.
- `NEXT_PUBLIC_SITE_URL` must be provided before a real deployment. Until then Next.js warns that social image URL resolution uses localhost and the sitemap intentionally contains no invented production URL.

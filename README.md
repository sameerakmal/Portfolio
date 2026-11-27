# sameer.exe — The Developer’s Journal

A monochrome editorial portfolio for Syed Sameer Akmal, built from the supplied PRD and visual reference. Next.js App Router, React, TypeScript, Tailwind CSS, GSAP/ScrollTrigger, Motion, Lucide, and a self-hosted React Bits Decrypted Text component. No backend or API keys are needed.

## Run locally

```sh
npm ci
npm run dev
```

For the production export:

```sh
npm run build
npm run preview
```

The static preview is at http://127.0.0.1:4173. `out/` contains the deployable site. Node 22 LTS or newer is recommended. `npm start` also serves the static export on port 4173.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

Browser tests launch an installed Google Chrome and start their own static preview. Alternatively install Playwright Chromium and remove `channel: 'chrome'` from `playwright.config.ts`. Build before running tests.

## Content & structure

- `app/page.tsx`: nine editorial sections.
- `app/projects/[slug]/page.tsx`: nine shareable, statically generated case studies.
- `data/personal.ts`: profile, links, and skill groups.
- `data/projects.ts`: typed, curated project inventory and source-confidence notes.
- `components/AnimatedMascot.tsx`: original SVG mascot with mood variants, offscreen pause, and reduced-motion fallback.
- `components/PageTurnTransition.tsx`: reversible, scroll-linked segmented paper-edge prototype.
- `components/AgentWorkflowDiagram.tsx`: local interactive explanation; no model calls.
- `components/DecryptedText.tsx`: official React Bits source; default hover-only animation.
- `public/projects/`: real public application captures. Missing screenshots use explicitly labelled workflow illustrations.
- `docs/`: design decisions, research evidence, screenshots, and validation.

## Vercel deployment

1. Push this project to your chosen Git repository and import it into Vercel as **Next.js**.
2. Use `npm run build`. Next.js produces `out/` because `output: 'export'` is configured.
3. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before the production build. This enables correct canonical URLs, an absolute sitemap, and social metadata. No fabricated domain is embedded in source.
4. Confirm the profile, résumé, contact information, and availability wording before making the portfolio public. The present copy deliberately makes no availability claim.
5. Redeploy when static inventory changes. There is no runtime GitHub dependency.

This workspace has not been deployed. The PRD requests Vercel and requires profile/availability confirmation before publication.

## Remaining editorial and motion work

A real portrait has not been provided. AutoTube implementation, LangGraph details, retries, scheduling, and current publishing status require owner evidence. The 700+ practice count is attributed to the supplied profile, not a live scraped total. Paper motion is a working curved-edge prototype, not yet the PRD’s fully art-directed full-sheet newspaper turn. See `docs/VALIDATION.md` and `docs/DESIGN.md` for scope and limits.

## Credits

Bricolage Grotesque, Space Mono, and Source Serif 4 are self-hosted with their OFL notices in `public/fonts/`. React Bits Decrypted Text is included under its MIT license in `docs/REACT-BITS-LICENSE.txt`. Mascot, layout, and schematic drawings are original project assets.

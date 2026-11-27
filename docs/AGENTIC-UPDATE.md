# Agentic AI portfolio update

Implemented on 27 November 2026. Local codebase update; no deployment performed.

## Source verification

Reviewed [AutoTube](https://github.com/sameerakmal/AutoTube) at commit `d89a1bd6317b2368d58d6b3205cc8e96d287dde1`: README, PROJECT_STATUS, architecture and evaluation docs, dependency manifests, research/video/review graphs, model adapters, workflow services, publishing controls and dashboard source. Descriptions distinguish model decisions from deterministic orchestration. LangGraph is implemented; LangChain, MCP and RAG are listed as learning interests. Multi-agent voice coordination, OpenRouter, LiveKit and speech integrations are supported by the existing RoxStar AI project record; its repository was not re-audited in this update.

Verified the [EpochByte channel](https://www.youtube.com/@EpochByte-c8l) through its public Shorts page and YouTube oEmbed. The public Short [Why the Moon Changes Shape](https://www.youtube.com/shorts/f6Ww_i5OU10) matches PROJECT_STATUS's one-off public-release record and oEmbed author/title. Thumbnail downloaded from the verified video's YouTube thumbnail URL. The older Mars export is private and is excluded. No audience statistics or unattended channel operation claims are included.

## Changes

- `data/projects.ts`: optional channel, demonstration and workflow fields; complete AutoTube case-study data, verified stack, responsibilities, constraints, GitHub and channel links. Archive and featured views share this record.
- `data/personal.ts`: categorized AI inventory with project experience and learning labels, followed by the seven general skills categories in requested order. Removed project-specific AutoTube skills block.
- `app/page.tsx`: focused introduction, About and AI Laboratory copy; prominent first AI skills block with animated SVG network.
- `app/layout.tsx`: focus-aligned SEO and new styles.
- `app/projects/[slug]/page.tsx`: channel action, interactive architecture and AutoTube in Action.
- `components/ProjectCard.tsx`, `ProjectVisual.tsx`, `ProjectArchive.tsx`: prominent first project, visible text actions and consistent shared data.
- `components/AutoTubeArchitecture.tsx`: source-based stage inspector, connecting-line animation, recovery and persistence explanation.
- `components/VideoDemonstrations.tsx`: actual thumbnail, click-to-load privacy-enhanced iframe, lazy loading, no autoplay, channel and direct-video fallback links.
- `app/agentic.css`: responsive newspaper borders, monochrome controls and reduced-motion-aware animation. Existing animation system retained; no new dependencies.
- `public/projects/epochbyte-moon.jpg`: verified Short thumbnail.
- `tests/accessibility.spec.ts`: added AutoTube case-study scans in both themes and mobile/desktop.
- `tests/portfolio.spec.ts`: replace outdated skills assertion; cover project links, workflow interaction, delayed embed creation and responsive overflow.

## Validation

ESLint, TypeScript and production static export passed. All 22 Playwright tests passed, including eight automated WCAG A/AA scans across light/dark themes and mobile/desktop, persisted theme, no-JavaScript theme control, command palette, direct case-study routes, reduced motion, reversible page-turn animation, AutoTube links/player, and 375/768/1440px overflow checks. Final validation after visual refinements passed. Additional case-study scans at 375/768/1440px in both themes reported zero violations; browser inspection reported no page errors or horizontal overflow. Rendered Chrome screenshots are in `docs/agentic-update/`.

## Limits

The in-app Browser runtime could not load its service module; installed Chrome via the existing Playwright setup was used for rendered inspection and tests. No AutoTube dashboard screenshots are present in its public repository, and no configured live application was available; the portfolio uses an explicitly labeled workflow illustration and the verified real video instead. AutoTube was source-reviewed, not run against live AI/YouTube services. Daily automation is documented as disabled; scheduled publishing is described as opt-in and approval-controlled. The production build reports the pre-existing missing `NEXT_PUBLIC_SITE_URL`; configure the actual deployment origin to resolve canonical/social-image URLs. No deployment URL was invented. The archive component remains unmounted, preserving the site's existing navigation.

# Public inventory review

Reviewed 26 November 2026 using the GitHub public API and public repository documentation. The first API page used `per_page=100`; page 2 returned an empty array. The full first-page result is preserved in `research/repositories.json`. No private repositories or credentials were accessed.

## Included case studies

| Project | Evidence | Important qualification |
| --- | --- | --- |
| AutoTube AI | `sameerakmal.github.io/index.html` | Public product information only; no public implementation repository. No verified LangGraph, scheduling, retries, FFmpeg, or active auto-publishing claim. |
| RoomieMatch | Repository README | Cookie-authenticated Socket.IO, lifestyle matching and authorization documented. Frontend capture returned HTTP 200. |
| AI Classroom Assistant | Processing, detector, and database source | The current detector is initialized without YOLO weights and uses OpenCV. MongoDB/SQLite fallback exists in source. No authentic app capture available. |
| Darukaa.Earth | Technical README | PostGIS, Mapbox, FastAPI, and analytics documented. Repo homepage and README have differing frontend URLs; captured the repository homepage successfully. |
| RoxStar AI | Technical README | Dual-agent voice architecture and failure handling documented. No independent reproduction of service latency or test totals claimed. |
| InterviewIQ | App screen routing; supplied PRD | Core screen flow confirmed. Features beyond this flow rely on the PRD. Gaze/blink observations explicitly described as experimental. |
| RoxStar Voice Studio | Technical README | Native audio, rooms, server-authoritative spin wheel documented. No claims of employment, performance metrics, or independently run upstream tests. |
| MedDeutsch | Technical README | Browser-local progress and A1/A2 clinical vocabulary documented. Live frontend captured. |
| DecisionLab | App routes and EvaluationBoard source | Drag/drop classifications, confidence, importance, routes and comparison confirmed. README itself is boilerplate; not used as feature evidence. |

Six additional archive records: Hangman, Basic Quiz, Calculator, Digital Clock, SSurfers, and Shopsy Clone. The first five are documented in `Web-Development-Projects`; they are grouped as earlier learning projects rather than inflated into separate major case studies. Their year is the source repository’s creation year (2024), not a verified individual release date. ShopsyClone was also created in 2024. All major repositories in the portfolio were created in 2026.

## Selection and exclusion

Empty WEBSITE; learning/assignment and solution collections (Coding-Platforms, GFG, Leetcode, Java, Javascript, NodeJS, React, SQL and semester assignments); profile metadata; duplicate/older portfolio sites and résumé sites are excluded. This avoids counting exercises, duplicated sites, and boilerplate as major products. DevTinder/DevTinder-web, TrelloClone, NexusAPI, JSrevisionDashboard, serial_coders and nested Web-development projects are discovery candidates for a later deeper code/history pass and are not presented as verified case studies. No claim of an exhaustive eligible-project audit is made.

Raw source excerpts and README snapshots are in `research/`. Public frontend status/capture results are in `research/captures.json`. Five screenshots are real captures made at 1280×800; CSS converts them to grayscale. The public RoomieMatch, Darukaa, and InterviewIQ captures appear in featured cards; MedDeutsch and DecisionLab captures appear in their case studies.

## Profile confidence

Name, location, education, skills and social links come from the supplied PRD. The 700+ algorithmic-problem count is explicitly attributed to that supplied profile; the linked résumé was not independently audited. No phone number, invented grades, work history, awards or certifications appear. Availability is omitted pending confirmation. No portrait was supplied.

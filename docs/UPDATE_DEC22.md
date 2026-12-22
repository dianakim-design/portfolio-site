# Update: Dec 22 Figma revision + remove the landing page

Read CLAUDE.md, docs/TYPE_SPEC.md and docs/LAYOUT_SPEC.md first. Keep the existing design tokens,
type scale and components. Do this in two commits.

## Commit 1 — The landing page goes away
There is one case study, so the home page with a single card adds a click and nothing else.
- `/` renders the case study directly (move the page from app/work/field-sales-crm to app/page.tsx,
  or render the same component). `/work/field-sales-crm` permanently redirects to `/` (next.config).
- Remove the home card markup and CASE_STUDIES usage that only the home page needed. Keep SITE.
- Header: keep "Diana Kim" on the left (links to `/`) and the Email + LinkedIn buttons on the right.
- Update metadata/OG: title "A field CRM for walk-in sales — Diana Kim", description = the hero lead.

## Commit 2 — Apply the new copy and images
- content/case-study.md is rewritten. Apply every section exactly; [brackets] are layout notes.
  Section order: Hero, Problem, Insight, Evolution, v1, v2, Outcome, Findings, Decisions,
  v3 Screens, LIVE APP, Date aggregation, Next. The old "11 Data" section is removed entirely.
- New / changed images in public/images (exported from Figma): hero-screens.png, problem-old-crm.png,
  v1-form.png, v2-diagram.png, v3-today.png, v3-log-visit.png, v3-detail.png, v3-edit.png,
  v3-new-business.png, dashboard.png. Delete the files that are no longer used
  (v1-01.png, v1-02.png, v1-03.png, data-model.png) and update docs/IMAGES.md.
  Read each image's real pixel size with a script and pass correct width/height to next/image.
- New reference screenshots are in docs/reference/ (one per section, same names as the Figma
  frames, e.g. "11 Date aggregation.png"). Compare each section with its reference at 1440 and fix
  differences in layout and type before moving on.
- Things that are new in code (not images): hero two-column layout with the outcome line and the
  demo link; v1 one-screen + one-card row; Outcome 4 columns with "Agreed"/"Approved" tags; v3 featured
  row + second row; Date aggregation FROM THE FIELD cards, pills and notes; Next test table and lessons.
- Contrast: small coral text on light backgrounds uses the deep coral #B5432F (WCAG AA). Large
  headlines keep #E8614D. Coral on dark sections keeps #F0907B.
- Check at 1440, 1024, 390 and 360: no horizontal scroll, images not upscaled past their pixels,
  tables become stacked rows on mobile.
Then push.

## Cleanup (do in commit 2)
Delete these leftovers (the assistant could not delete files on this machine):
- public/Walk-in Sales CRM — UX Case Study (2)/ (empty folder) and public/images/Walk-in Sales CRM — UX Case Study/ if present
- public/images/v1-01.png, v1-02.png, v1-03.png, data-model.png
- docs/reference/11 Data.png (that section no longer exists)

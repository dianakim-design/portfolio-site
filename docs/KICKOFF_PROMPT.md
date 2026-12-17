# First prompt for Claude Code (paste in portfolio-site)

Read CLAUDE.md, content/case-study.md, docs/IMAGES.md and docs/brand-tokens.css before writing code.

Build my portfolio site with Next.js (App Router, TypeScript) and Tailwind in this folder.

Pages
1. `/` — a short home: my name (Diana Kim), one line ("Product designer who builds the tools she designs."), and a large card linking to the case study. Leave room for more case studies later.
2. `/work/field-sales-crm` — the full case study, section by section from content/case-study.md, in that order, including the new LIVE APP section after "10 v3 Screens".

Design
- Match the Figma case study: brand tokens, DM Sans, two-line headlines with the second line coral, coral-dot eyebrows, alternating cream and rose-mist sections, dark sections where the content file says [dark section].
- Build text, cards, tables, metrics and the before/after list in code. Use images from public/images only for screenshots and diagrams (names in docs/IMAGES.md). If an image is missing, show a neutral placeholder with its file name so I can see what to export.
- Responsive: check 1440, 1024, 390 and 360. On mobile, multi-column rows stack; the four phone screens become a horizontal swipe row with snap.
- Live app section: on desktop, an iframe of `process.env.NEXT_PUBLIC_DEMO_URL` inside a phone frame (390x844, scaled to fit) next to the suggested tasks. On mobile, a large "Open the live app" button that opens the same URL in a new tab. If the env var is missing, show the button disabled with "Demo link coming soon".
- Small sticky header with my name and a "Try the app" link that jumps to the live app section. Footer with the fictional-data note, GitHub (https://github.com/dianakim-design) and email placeholder I will fill in.
- Good defaults: page titles and descriptions, an Open Graph image from the hero, favicon, alt text on every image, keyboard focus styles.

Don't add dependencies beyond Next.js, Tailwind and next/font without asking. When done, run lint and build, tell me what to open, and give me the commands to create the GitHub repo and push.

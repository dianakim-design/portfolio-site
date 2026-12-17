# Portfolio site — Diana Kim

Personal product design portfolio. First case study: Field Sales CRM.

## Stack
- Next.js (App Router, TypeScript) + Tailwind CSS
- Deployed on Vercel from GitHub (repo: dianakim-design/portfolio-site)
- No database, no secrets. Everything is static except the embedded live app.

## Rules
- Content comes from `content/case-study.md`. Do not invent facts, numbers, or quotes. If copy looks wrong, ask.
- Brand: use the tokens in `docs/brand-tokens.css` (cream/tan/warm ink, one coral accent, DM Sans only).
  Headlines are two clauses on two lines, the second line coral. Eyebrow: 6px coral dot + small caps label.
  No em dashes, no exclamation points, no emoji. Sentence case.
- Responsive is required. Check every section at 1440px, 1024px, 390px and 360px wide.
  Multi-column rows stack to one column on mobile. Phone screens scroll horizontally on mobile (snap), never shrink below readable.
- Images live in `public/images/` (see docs/IMAGES.md). Use next/image with width/height and alt text.
- The live app is embedded from `NEXT_PUBLIC_DEMO_URL` (see docs/KICKOFF_PROMPT.md).
- All business names and people are fictional. Keep the footer note.
- Run `npm run lint` and `npm run build` before saying a task is done.

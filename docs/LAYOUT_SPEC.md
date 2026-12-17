# Layout spec

The Figma case study is the source of truth for layout. Each section has a reference screenshot at 1440px wide in `docs/reference/` (for example `docs/reference/02 Problem.png`).

## How to work
For every section: open its reference PNG, take a screenshot of the same section on localhost at 1440px, and compare them side by side. Match:
- which elements sit side by side vs stacked, and their order
- column widths and the gap between columns
- vertical alignment (top vs center)
- card style: radius, padding, border, fill, and how fields inside are drawn
Do not redesign or "improve" a layout. If something cannot be matched, ask.
Type values come from TYPE_SPEC.md.

## 02 Problem (exact)
- One row: left text column 616 wide, right card 440 wide, gap 64. Both columns are vertically CENTERED to each other.
- The eyebrow and headline are INSIDE the left column (not a full-width header above the row).
- Left column: eyebrow → headline → 3 paragraphs, gap 20 between all of them. Paragraphs 18/28, #776D62.
- Card: fill #FFFFFF, 1px #E8E2D9 border, radius 20, padding 28, items stacked with gap 14, no shadow.
  - Title: "BEFORE · OLD CRM RECORD" 12 / 500, tracking 0.08em, #B3A99D.
  - Each field = label above a filled box (NOT a two-column table, no divider lines):
    label 13 / 400 #776D62, 6 below it the box: fill #F5F1EA, radius 12, padding 12 × 14, value 15/22 400 #1A1815.
    Fields: Visit date, Business info, Decision maker?, Last follow-up, Memo (memo value without quotes).
  - Missing block: no background box. 6 top padding, "MISSING" 12 / 600 #E8614D (not uppercase-tracked), 8 below it the tags.
    Tags: dashed 1px #E8614D border (dash 4, gap 3), radius 8, padding 5 × 10, text 13 #E8614D, gap 6, wrapping.
- Mobile: stack (text first, then the card at full width).

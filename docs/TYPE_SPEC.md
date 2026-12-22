# Type and layout spec (measured from the Figma case study)

The site must match these values exactly at 1440px. Font: DM Sans only (weights 400 Regular, 500 Medium, 600 SemiBold). Never use 700 Bold.
Letter spacing in % means em: -4% = -0.04em. "auto" line height = normal.

## Colors
| Token | Hex | Use |
|---|---|---|
| ink-bg (dark sections) | #0F0E0C | Hero, Outcome, Next backgrounds |
| bg | #FAF7F2 | cream sections; also primary text on dark |
| rose-mist | #FDF4F0 | alternate light sections |
| text | #1A1815 | headings on light |
| body | #776D62 | body copy on light |
| eyebrow-light | #5A5249 | eyebrow text on light |
| subtle | #B3A99D | hero lead, meta labels on dark |
| rose | #E8614D | coral on LIGHT backgrounds (second headline line, numbers) |
| rose-bright | #F0907B | coral on DARK backgrounds (never use #E8614D on dark) |

## Type roles (desktop)
| Role | Size / line height | Weight | Tracking | Color |
|---|---|---|---|---|
| Hero headline line 1 | 72 / 76 | 600 | -0.04em | #FFFFFF |
| Hero headline line 2 | 72 / 76 | 500 | -0.04em | #F0907B |
| Section headline line 1 | 44 / 47 | 600 | -0.035em | #1A1815 (light) / #FAF7F2 (dark) |
| Section headline line 2 | 44 / 47 | 500 on light, 600 on dark | -0.03em | #E8614D (light) / #F0907B (dark) |
| Metric number | 40 / 44 | 600 | -0.02em | #FAF7F2 |
| Hero lead | 22 / 34 | 400 | 0 | #B3A99D |
| Section lead | 20 / 32 | 400 | 0 | #776D62 (light) / #FAF7F2 at 70% (dark) |
| Body | 18 / 28 | 400 | 0 | #776D62 |
| Card title large (decisions) | 24 / 32 | 600 | 0 | #1A1815 |
| Card title (evolution) | 22 / normal | 600 | 0 | #1A1815 |
| Card title (findings) | 19 / 26 | 600 | 0 | #1A1815 |
| Screen title under phones | 20 / normal | 600 | 0 | #1A1815 |
| Card body | 17 / 26 or 16 / 24 | 400 | 0 | #776D62 |
| Small body / captions | 15 / 22 | 400 | 0 | #776D62 |
| Card footnote line | 14 / 20 | 500 | 0 | #1A1815 |
| Eyebrow | 12 / normal | 500 | 0.12em, uppercase | #5A5249 (light) / #FAF7F2 at 70% (dark); 6px dot #E8614D before it, 8px gap |
| Hero meta label | 12 / normal | 400 | 0.08em, uppercase | #B3A99D |
| Hero meta value | 17 / normal | 500 | 0 | #FFFFFF |
| Footer note | 12 / normal | 400 | 0 | #FAF7F2 at 45% |

## Layout (desktop)
- Page frame 1440 wide. Every section: padding 120 top, 120 bottom, 160 left/right → content width 1120. Do not center a wider container.
- Vertical gap inside a section: 40 (56 in Hero, Outcome and Next, 48 in Insight).
- Header block (eyebrow, headline, lead): eyebrow → headline gap 16, headline → lead gap 16.
- Lead text max width 820–860.
- Hero meta row: four items, each hugging its content, 72px between items, no divider line, sits 56 below the lead. Hero has no extra empty space below the meta row (bottom padding equals the section's gap, not 120).
- Section background order: Hero dark, Problem cream, Insight rose-mist, Evolution cream, v1 rose-mist, v2 cream, Outcome dark, Findings rose-mist, Decisions cream, v3 rose-mist, Live app cream, Data rose-mist, Next dark.

## Responsive
| Width | Hero headline | Section headline | Metric | Lead | Section padding |
|---|---|---|---|---|---|
| ≥1280 | 72/76 | 44/47 | 40/44 | 22/34, 20/32 | 120 × 160 |
| 768–1279 | 56/60 | 36/40 | 40/44 | 20/30, 18/28 | 96 × 48 |
| <768 | 40/44 | 30/34 | 40/44 | 18/28, 17/27 | 72 × 20 |
Keep the same weights, tracking and colors at every size. On mobile the hero meta row becomes a 2×2 grid.

## Buttons (hero)
Pill (fully rounded), height 48, padding 0 24, text 15 / 500.
- On dark sections: primary = fill #FAF7F2, text #0F0E0C, 1.5px #E8614D stroke. Secondary = transparent, 1px #FAF7F2 at 20% stroke, text #FAF7F2.
- On light sections: primary = fill #0F0E0C, text #FAF7F2, 1.5px #E8614D stroke. Secondary = transparent, 1px #1A1815 at 15% stroke, text #1A1815.

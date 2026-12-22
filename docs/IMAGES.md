# Images to export from Figma

File: "MOMO Sales CRM — UX Case Study" (Figma). Export each frame as PNG at 2x into `public/images/` with these names.
Select the frame in Figma → right panel → Export → PNG, 2x → Export.

| File name | What to select in Figma |
|---|---|
| hero-screens.png | 01 Hero → the Today and Log visit phones together |
| problem-old-crm.png | 02 Problem → the old CRM record card, without the label above it |
| insight-before-after.png | 03 Insight → the Before card and the After table (kept for reference; the site builds this in code) |
| v1-form.png | 05 v1 → the long form phone |
| v2-diagram.png | 06 v2 → the shared database diagram card |
| v2-businesses.png, v2-new.png, v2-detail.png, v2-edit.png | 06 v2 → each phone screen (just the phone) |
| v3-today.png, v3-log-visit.png | 10 v3 Screens → the two large phones (3x) |
| v3-detail.png, v3-edit.png, v3-new-business.png | 10 v3 Screens → the three small phones (3x) |
| dashboard.png | 11 Date aggregation → the Objection insights dashboard |

The site reads each PNG's pixel size from the file, so a new export needs no code change.

Everything else (headlines, cards, tables, the before/after list) is built in code from `content/case-study.md`, not exported as images, so it stays sharp and responsive.

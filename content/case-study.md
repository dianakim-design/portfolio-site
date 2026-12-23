# Field Sales CRM — case study copy

Source of truth for the site. Copied from the Figma case study (Dec 22 version). Notes in [brackets] describe layout, not text to show.
All business names, people, and notes are fictional. Compare every section with docs/reference/<section>.png.

## 01 Hero [dark section, two columns: text left, image right]
Headline: A field CRM / internal tool / for walk-in sales. [lines 1–2 cream, line 3 coral]
Lead: Turning in-store conversations into follow-ups reps act on, and into clean data the company can sync to its internal CRM.
Meta: Role — Sole designer & builder (as Client Partner) · Users — Me, for 3 months · designed for a team · Tools — Figma · Airtable · Next.js · Vercel · Timeline — Jun – Sep 2026
[The demo link is now the primary button "Open the live demo →" (NEXT_PUBLIC_DEMO_URL, new tab)]
[One button only: "Open the live demo →" (no View code)]
[Image right: hero-screens.png (Today + Log visit phones)]

## 02 Problem
Eyebrow: The problem
Headline: We know who we met. / Not why they hesitated.
Body:
- I was a Client Partner at an AI photography SaaS company that replicates the traditional photoshoot process. My job was bringing in new clients and coordinating between them and our engineering team.
- Our existing CRM tracked the basics for each store: the visit date, business info, whether we met the decision maker, the date of the last follow-up, and a short free-text memo.
- What it couldn’t hold was the story of each visit: what we showed, how they reacted, why they hesitated, and what to do next. The memo caught fragments, but it couldn’t be sorted, filtered, or counted, so the rest lived in reps’ heads. **I built a tool to capture it.** [last sentence semibold, deep coral]
Right column: small label above the card "BEFORE · OLD CRM RECORD", then image problem-old-crm.png (now includes Status: Interested).

## 03 Insight [unchanged except copy below]
Eyebrow: The insight
Headline: Same “interested.” / Different reasons.
Lead: In the old CRM, every promising store looked the same: interested. But each one wanted the platform for a different reason, and that reason decides what the rep should do next and what the next meeting should be about. The goal was to turn that intent into data.
[Image: insight-before-after.png — keep existing file]
Formula strip: Reason (Why they want it) → Next action (What the rep does) + Meeting focus (What to show and say)
Note: One new field in the visit log, the reason, now shapes the other two. Over time it also shows which reasons turn into customers. Store examples are fictional.

## 04 Evolution [shorter section: 80px top/bottom padding on desktop]
Eyebrow: How it evolved
Headline: Three versions. [one line only, no coral second line]
- v1 · Local visit log — One long form that held every detail of a visit, saved only on the rep’s own device. A richer memo, not yet a system.
- v2 · A shared log for the team — Connected the form to Airtable so every entry syncs to a remote server. One link, built so the whole team could log to the same place.
- v3 · Action-first redesign — Reworked the UI around what matters first: priority up front, and next steps as a checklist reps tick off.
[No bold closing lines under the columns anymore.]

## 05 v1 [shortened: one screen + one lesson, side by side]
Eyebrow: v1 · Visit log form
Headline: From a memo / to one long form.
Lead: The first version put every part of a visit into one long form: who we met, what we showed, how the store reacted, the main objection, the pipeline stage, the priority, and the next action. Entries were saved only on the rep’s device.
Left: image v1-form.png, caption title "One long form", caption "Visit details, pipeline, priority, and next action all lived in one long form, about three screens per store."
Right card: What v1 taught me — Tapping tags instead of typing made reactions and objections countable for the first time. But reaction, stage, and priority were picked separately, so a hot lead with the decision maker could still be saved as P2. And entries never left my phone.
[Remove v1-01/02/03 and the three small cards.]

## 06 v2
Eyebrow: v2 · Shipped
Headline: From one phone / to one shared database.
Body: I connected the form to Airtable so every entry syncs to a remote server, and shared it as one link, built so the whole team could log to the same database. Then I added a searchable list, a detail view, editing, and qualification fields: current photo method, monthly SKU volume, recommended demo focus, and a status from New lead to Closed.
Body: I was its only user for three months, and logging real stores showed what the form alone could not.
[Image: v2-diagram.png (now "Me" + two faded "Future rep")]
Screens [unchanged images]:
- Businesses — Every logged store in one searchable list, with priority and status on each row.
- New business — One long form: 19 fields in 7 sections, from brand to personal notes.
- Detail — Qualification and context for one store, with Edit and Delete at the bottom.
- Edit — The same form, prefilled. Saving writes straight back to Airtable.
Caption: v2, rebuilt here with fictional stores. The live app runs on Netlify and Airtable.

## 07 Outcome [dark section]
Eyebrow: Outcome
Headline: Three months in the field. / Enough to rethink the company CRM.
Lead: 30+ stores in three months, each logged with how they reacted and why they hesitated. Sorted by reason, one “interested” label split into stores that needed different next steps.
Metrics [4 columns, hairline on top, no boxes, no descriptions; big numbers 40/44]:
- FIELD USE — 3 months
- STORES LOGGED — 30+
- DECISION [tag: Agreed · not built yet] — CRM rebuild
- DECISION [tag: Approved internally] — Paid pilot

## 08 Findings [4 cards, 2x2 grid, equal height]
Eyebrow: What using v2 taught me
Headline: Four problems / that only showed up in real use.
1. The list didn’t say what to do next — Most stores showed the same “Contacted” badge, so the list couldn’t guide the day. → Lead each card with the next action and its due date.
2. The form was too long to finish — 19 fields in 7 sections, all on one screen, filled in between stores or in front of the client. → Ask only for the business, next step, and due date; move the rest to Edit.
3. Last contact was free text — “Follow-up meeting after walk-in, Jun 10” can’t be sorted or trigger a reminder. → Split it into a date picker and a contact-type choice.
4. Each visit overwrote the last — One “last contact” field meant the history of a store was lost. → One record per visit, shown as a timeline.

## 10 v3 Screens [the old "09 Decisions" section is removed; its points now sit next to the screens as small decision tags]
Eyebrow: v3 · Redesign
Headline: Optimize for the next action. / Not the record.
Lead: An action-first redesign that helps reps capture visits, prioritize leads, and follow through.
Featured row [2 items; large phone + title, decision tags (deep coral outline pills), caption]:
- Today (v3-today.png) — tags: Show actions, not stores — Rows read “Send demo samples” over “Ridgeline Denim · Sam,” grouped Overdue → Today → In 3 days → In 2 weeks → Later. The ring color is the priority; tap it to finish.
- Log visit (v3-log-visit.png) — tags: Essentials now, details later · Prevent duplicates while typing · Suggest priority, don’t ask for it — 3 required fields, down from 19 in v2. Typing “Ridge” shows Ridgeline Denim first, so a revisit adds a visit, not a second store. Visit details suggest P1–P4 from decision maker + interest (Yes + High = P1); the rep can override.
Second row [3 items]:
- Business detail (v3-detail.png) — tag: Remember every visit — Every visit is a dated record, not an overwrite, so the next rep sees each past reaction and objection.
- Edit business (v3-edit.png) — Product (multi) and business type (one) are split, and checkboxes show which is which.
- New business (v3-new-business.png) — For leads met before a visit. Name only, then straight into the first follow-up.

## LIVE APP [keep, right after 10 v3 Screens]
Eyebrow: Try it
Headline: This is the real app. / Go ahead, log a visit.
Lead: The v3 you just saw, running live with fictional stores. Add a visit, tick off a follow-up, edit a business. Your changes stay on your device, and Reset brings everything back.
Suggested tasks:
1. Log a visit to “Ridgeline Denim”. Notice it finds the existing store first.
2. Tick off the overdue follow-up at the top and watch the progress card change.
3. Add a new business from the Businesses tab.
Small print: Built with Next.js and Airtable, deployed on Vercel. In this demo, data is stored only in your browser.

## 11 Date aggregation [light rose section; replaces the old "11 Data" section, which is removed]
Eyebrow: What this data could answer
Headline: “Not now” wasn’t always about time. / Often it was about risk.
Lead: Splitting interest and objections into fixed options was never the end goal. It turned every visit into a dated row, and dated rows show what a single memo can’t: what keeps happening, and why.
Block "FROM THE FIELD" [dark pill label + text]: What I actually heard from stores, and what the pilot proposal was built on.
3 white cards [equal height]:
- Details had to be exact — Buyers relied on precise garment details, so AI output had to match the real product.
- Switching felt risky — Moving from AI samples to full-collection production meant replacing a workflow that already worked.
- Sometimes it was the calendar — Some stores were mid-season or between collections and simply needed a later date.
Line under cards [ink, medium]: → Led to a paid small-batch pilot with hands-on client support and human image review, approved internally.
Block "DEMO DATA" [coral outline pill + text]: The dashboard below shows how the same pattern would surface in the logged data. Fictional records from the live demo.
[Image: dashboard.png, full content width, rounded 20, alt text: "Objection insights dashboard with demo data: 31 'not now' visits, 65% with no other reason, 5 stores said it twice or more, 4 of 5 later named AI concern, suggested play a small-batch pilot."]

## 12 Next [dark section, the page ends here]
Eyebrow: What’s next
Headline: What I’ll test next. / And what I’d change.
[The Before → With v3 table is removed; it repeated Findings and v3 Screens.]
How I’ll test v3 [subhead 22px]: v3 hasn’t been tested yet. Next, 3–5 people with field sales experience log the same store visit in v2 and in v3, without help. These are the numbers I’ll report:
Test table [Metric | Compare | Result]:
- Time to log one visit | v2 vs. v3 | To be measured
- Saved a visit without help | e.g. 4 of 5 people | To be measured
- Time to find today’s to-dos | v2 list vs. v3 Today | To be measured
What I’d do differently [subhead 22px, 3 columns with hairline on top]:
- I was the only user for 3 months, so every field fit how I sell. I surveyed the other reps after v2; next time I’d ask before v1.
- v1 asked for reaction, stage, and priority separately, and they clashed. I’d set the fields and their rules before the form.
- My manager was convinced by 30+ stores split by reason, not by the screens. I’d put the data in front of him weeks earlier.
Footer: All business names, people, and notes shown are fictional.

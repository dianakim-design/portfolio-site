# Field Sales CRM — case study copy

Source of truth for the site. Copied from the Figma case study. Notes in [brackets] describe layout, not text to show.
All business names, people, and notes are fictional.

## 01 Hero [dark section]
Eyebrow: Case study · Internal B2B tool · Mobile
Headline: A field CRM / for walk-in sales.
Lead: Turning in-store conversations into follow-ups reps act on, and into clean data the company can sync to its internal CRM.
Meta: Role — Product design · Users — Walk-in sales reps · Tools — Figma · Airtable · Next.js · Vercel · Timeline — Jun – Sep 2026
[Buttons: "Try the live app" (scrolls to the live app section) · "View code" (https://github.com/dianakim-design/field-sales-crm)]

## 02 Problem
Eyebrow: The problem
Headline: We knew who we met. / Not what happened.
Body:
- Our sales team walked into wholesale stores in LA’s Fashion District, one after another. Each visit was a short, in-person pitch, and the next store was a few doors away.
- Our internal CRM tracked the basics for each store: the visit date, business info, whether we met the decision maker, the date of the last follow-up, and a short free-text memo.
- What it couldn’t hold was the story of each visit: what we showed, how they reacted, why they hesitated, and what to do next. The memo caught fragments, but it couldn’t be sorted, filtered, or counted, so the rest lived in reps’ heads. I built a tool to capture it.
Card "Before · Old CRM record": Visit date Dec 4, 2026 · Business info Ridgeline Denim · Wholesale · (213) 555-0142 · Decision maker? Yes · Last follow-up Nov 28, 2026 · Memo "talked w/ owner, liked samples, price?? follow up next wk"
Missing tags: Why they’re interested · What we showed · Their reaction · Objections · Next step

## 03 Insight
Eyebrow: The insight
Headline: Same “interested.” / Different reasons.
Lead: In the old CRM, every promising store looked the same: interested. But each one wanted the platform for a different reason, and that reason decides what the rep should do next and what the next meeting should be about. The goal was to turn that intent into data.
Before — What the CRM saw: Ridgeline Denim (Denim wholesaler) Interested · Petal Bridal House (Bridal boutique) Interested · Northbound Active (Activewear brand, online) Interested
After — What the rep now captures [table: Why they want it | Next action | Meeting focus]:
1. Fine denim details come out wrong on other AI tools | Generate demo samples on their own garments | Other AI tools: Washes and stitching come out wrong. / With us: Accurate garment details, shown next to their real product.
2. Needs every dress style shot for a new collection. A studio day per style costs too much. | Send a per-look cost comparison: studio vs. AI | Studio shoot: High cost per style. One set of shots. / With us: Lower cost per look. One style becomes many angles, crops, and poses.
3. Pays for several AI tools. | Open a trial account | Their stack: Single-purpose AI tools give a few images at a time. Every new concept needs another platform, so they pay for several. / With us: The whole photoshoot in one subscription. Batch entire collections, and each look speeds up the next.
Formula strip: Reason (Why they want it) → Next action (What the rep does) + Meeting focus (What to show and say)
Note: One new field in the visit log, the reason, now shapes the other two. Over time it also shows which reasons turn into customers. Store examples are fictional.

## 04 Evolution
Eyebrow: How it evolved
Headline: Three versions. / Each one fixing the last.
- v1 · Local visit log — One long form that held every detail of a visit, saved only on the rep’s own device. A richer memo, not yet a system. **Structured, but stuck on one phone.**
- v2 · One shared database — Connected the form to Airtable so every entry syncs to a server. One link, built so the whole team could log to the same place. **A month of real use exposed gaps in the list and the fields.**
- v3 · Action-first redesign — Reworked the UI around what matters first: priority up front, and next steps as a checklist reps tick off. **Designed and built after I left. Testing next.**

## 05 v1
Eyebrow: v1 · Visit log form
Headline: From a memo / to one long form.
Lead: The first version put every part of a visit into one long form: who we met, what we showed, how the store reacted, the main objection, the pipeline stage, the priority, and the next action. Entries were saved only on the rep’s device.
[Images: v1-01, v1-02, v1-03]
- What worked: Chips made reactions, objections, and next steps countable for the first time.
- What didn’t: Entries stayed on one device, so no one else saw them. And three screens of fields is a lot between store visits.
- Hidden conflict: Reaction, pipeline stage, and priority overlapped. A visit with the decision maker and strong interest could still be saved as P2.

## 06 v2
Eyebrow: v2 · Shipped
Headline: From one phone / to one shared database.
Body: I connected the form to Airtable so every entry syncs to a server, and shared it as one link, built so the whole team could log to the same database. Then I added a searchable list, a detail view, editing, and qualification fields: current photo method, monthly SKU volume, recommended demo focus, and a status from New lead to Closed.
Body: A month of logging real stores showed what the form alone could not.
[Image: v2-diagram — caption: v1 lived on one phone. v2 was built to put every rep’s visits in one place.]
Screens:
- Businesses — Every logged store in one searchable list, with priority and status on each row.
- New business — One long form: 19 fields in 7 sections, from brand to personal notes.
- Detail — Qualification and context for one store, with Edit and Delete at the bottom.
- Edit — The same form, prefilled. Saving writes straight back to Airtable.
Caption: v2, rebuilt here with fictional stores. The live app runs on Netlify and Airtable.

## 07 Outcome [dark section]
Eyebrow: Outcome
Headline: One month in the field. / Enough to rethink the company CRM.
Lead: The existing CRM gave every interested store the same label. The reasons behind that interest were the missing data, and they became the case for change.
Metrics [3 columns, hairline on top, no boxes]:
- FIELD USE — 1 month — Every walk-in visit logged, between stores.
- STORES LOGGED — 40–50 — Each saved with the reason behind the interest, not just the interest.
- DECISION [tag: Approved] — CRM rebuild — My manager agreed the existing CRM couldn’t tell one “interested” from another, and approved rebuilding it around my categories.

## 08 Findings
Eyebrow: What using v2 taught me
Headline: Six problems / that only showed up in real use.
1. The list didn’t say what to do next — Most stores showed the same “Contacted” badge, so the list couldn’t guide the day. → Lead each card with the next action and its due date.
2. Priority was shown twice — A color dot and a “P1” label carried the same information. → Keep one tag and use the space for the next action.
3. Last contact was free text — “Follow-up meeting after walk-in, Jun 10” can’t be sorted or trigger a reminder. → Split it into a date picker and a contact-type choice.
4. Multi-select looked like single-select — Category and next step allowed several picks, but the chips gave no hint, and detail showed “Womenswear,Denim,Activewear”. → Checkbox chips for multi-select; chips in detail too.
5. Delete was as loud as Edit — Two equal buttons, and Delete permanently removes the Airtable record. → Move Delete into an overflow menu; prefer Archive.
6. Each visit overwrote the last — One “last contact” field meant the history of a store was lost. → One record per visit, shown as a timeline.

## 09 Decisions
Eyebrow: Key design decisions
Headline: Optimize for the next action. / Not the record.
1. Show actions, not stores — Today is a list of follow-ups grouped into Overdue, Today, and This week. Each row is an action with a store underneath, and a progress bar shows how much of the day is done.
2. Essentials now, details later — Logging a visit needs only three things: the business, the next step, and its due date. Decision maker, interest, reasons, and objections are a tap each, and profile fields move to the Edit screen.
3. Suggest priority, don’t ask for it — Priority is calculated from decision maker + reaction, shown with its reason, and can be changed. This removes the P1/P2 conflict from v1.
4. Remember every visit — Each visit is its own record on a timeline, so the next rep sees the full history before walking in.
5. Prevent duplicates while typing — Typing a store name surfaces existing matches, so a revisit becomes a new visit, not a second store.

## 10 v3 Screens
Eyebrow: v3 · Redesign
Headline: Four screens, one flow. / See the day, log the visit, act.
- Today — A to-do list of follow-ups, not a list of stores. Tap the ring to complete; color shows priority.
- Log visit — A sheet over the current screen. It asks why the store is interested, finds existing stores first, and suggests priority.
- Business detail — One-tap contact, the next action on top, details in one group, and every visit in the activity log.
- Edit business — Product and business type are split. Last contact is a real date. Checkboxes mark multi-select.

## LIVE APP [new section, right after 10 v3 Screens]
Eyebrow: Try it
Headline: This is the real app. / Go ahead, log a visit.
Lead: The v3 you just saw, running live with fictional stores. Add a visit, tick off a follow-up, edit a business. Your changes stay on your device, and Reset brings everything back.
[Desktop: the app in a phone frame (iframe of NEXT_PUBLIC_DEMO_URL, 390x844) next to 3 suggested tasks.
 Mobile: a large "Open the live app" button that opens NEXT_PUBLIC_DEMO_URL in a new tab, plus the same 3 tasks.]
Suggested tasks:
1. Log a visit to "Ridgeline Denim". Notice it finds the existing store first.
2. Tick off an overdue follow-up and watch the progress card change.
3. Open a business and edit its photo method.
Small print: Built with Next.js and Airtable, deployed on Vercel. In this demo, data is stored only in your browser.

## 11 Data
Eyebrow: Built for the CRM sync
Headline: Clean data is a feature. / Not a side effect.
Lead: The tool also feeds the company’s internal CRM later. So every field that matters is a date, a fixed option, or its own record.
Entities: Business (name · product[] · type · photo method · SKU range) · Contacts (name · role · decision maker: bool) · Visits (date · type · reaction · objections[] · note) · Next action (action · due date · status)
Table Field | v2 | v3:
- Last contact | Free text | Date + contact type
- Category | One mixed list | Product (multi) + business type (one)
- Priority | Picked by hand | Suggested from rules, editable
- Next step | No date | Action + due date
- Visit history | Overwritten | One record per visit

## 12 Next [dark section]
Eyebrow: What’s next
Headline: Same visit. / Now it tells you what’s next.
Before → With v3:
- “Interested” was one label for every store. → Why they’re interested is picked from chips, so the same label splits by reason.
- What we showed, their reaction, and objections were buried in a memo. → Objections and the next step are their own fields, ready to sort and count.
- The next step lived in my head. → Today opens on what’s due, with overdue follow-ups first.
- Every store looked equally urgent. → Priority is suggested from decision maker and interest level.
- A long form, hard to finish between stores. → Three required fields: business, next step, due date.
Body: v3 is designed so someone else can log a visit without me explaining it. Next, a 5-person usability test checks exactly that, then a 2-week field pilot shows whether the reasons change what reps do next.
What I’d do differently:
- I was the user, which made the problem easy to see and easy to over-fit. I’d bring in other reps sooner.
- Model the data before the form. The reasons were the data all along.
- The categories made the case to my manager, not the screens.
Footer: All business names, people, and notes shown are fictional.

// Field Sales CRM case study, transcribed from content/case-study.md (the source of truth).
// Layout notes in [brackets] there became structure here. Do not edit facts in this file only:
// change content/case-study.md first, then mirror it here.

/** One line per entry; the last one is coral. */
export type Headline = readonly string[];

export const hero = {
  headline: ["A field CRM", "internal tool", "for walk-in sales."] as Headline,
  lead: "Turning in-store conversations into follow-ups reps act on, and into clean data the company can sync to its internal CRM.",
  outcome:
    "Used it myself for 3 months across 20+ stores. My manager agreed to rebuild the company CRM around its categories.",
  meta: [
    { label: "Role", value: "Sole designer & builder (as Client Partner)" },
    { label: "Users", value: "Me, for 3 months · designed for a team" },
    { label: "Tools", value: "Figma · Airtable · Next.js · Vercel" },
    { label: "Timeline", value: "Jun – Sep 2026" },
  ],
  codeUrl: "https://github.com/dianakim-design/field-sales-crm",
  image: {
    file: "hero-screens.png",
    alt: "Two phone screens: Today, with follow-ups grouped by due date, and Log visit, where typing “Ridge” finds Ridgeline Denim",
  },
};

export const problem = {
  eyebrow: "The problem",
  headline: ["We know who we met.", "Not why they hesitated."] as Headline,
  body: [
    "I was a Client Partner at an AI photography SaaS company that replicates the traditional photoshoot process. My job was bringing in new clients and coordinating between them and our engineering team.",
    "Our existing CRM tracked the basics for each store: the visit date, business info, whether we met the decision maker, the date of the last follow-up, and a short free-text memo.",
    "What it couldn’t hold was the story of each visit: what we showed, how they reacted, why they hesitated, and what to do next. The memo caught fragments, but it couldn’t be sorted, filtered, or counted, so the rest lived in reps’ heads.",
  ],
  closing: "I built a tool to capture it.",
  card: {
    title: "Before · Old CRM record",
    file: "problem-old-crm.png",
    alt: "Old CRM record. Visit date: Dec 4, 2026. Business info: Ridgeline Denim, wholesale, (213) 555-0142. Decision maker: yes. Status: Interested. Last follow-up: Nov 28, 2026. Memo: talked w/ owner, liked samples, price?? follow up next wk. Missing: why they’re interested, what we showed, their reaction, objections, next step.",
  },
};

export const insight = {
  eyebrow: "The insight",
  headline: ["Same “interested.”", "Different reasons."] as Headline,
  lead: "In the old CRM, every promising store looked the same: interested. But each one wanted the platform for a different reason, and that reason decides what the rep should do next and what the next meeting should be about. The goal was to turn that intent into data.",
  before: {
    title: "Before",
    subtitle: "What the CRM saw",
    stores: [
      { name: "Ridgeline Denim", kind: "Denim wholesaler", label: "Interested" },
      { name: "Petal Bridal House", kind: "Bridal boutique", label: "Interested" },
      { name: "Northbound Active", kind: "Activewear brand, online", label: "Interested" },
    ],
  },
  after: {
    title: "After",
    subtitle: "What the rep now captures",
    columns: ["Why they want it", "Next action", "Meeting focus"],
    rows: [
      {
        why: "Fine denim details come out wrong on other AI tools",
        action: "Generate demo samples on their own garments",
        focus: [
          { label: "Other AI tools", text: "Washes and stitching come out wrong." },
          { label: "With us", text: "Accurate garment details, shown next to their real product." },
        ],
      },
      {
        why: "Needs every dress style shot for a new collection. A studio day per style costs too much.",
        action: "Send a per-look cost comparison: studio vs. AI",
        focus: [
          { label: "Studio shoot", text: "High cost per style. One set of shots." },
          { label: "With us", text: "Lower cost per look. One style becomes many angles, crops, and poses." },
        ],
      },
      {
        why: "Pays for several AI tools.",
        action: "Open a trial account",
        focus: [
          {
            label: "Their stack",
            text: "Single-purpose AI tools give a few images at a time. Every new concept needs another platform, so they pay for several.",
          },
          {
            label: "With us",
            text: "The whole photoshoot in one subscription. Batch entire collections, and each look speeds up the next.",
          },
        ],
      },
    ],
  },
  formula: [
    { term: "Reason", meaning: "Why they want it" },
    { term: "Next action", meaning: "What the rep does" },
    { term: "Meeting focus", meaning: "What to show and say" },
  ],
  note: "One new field in the visit log, the reason, now shapes the other two. Over time it also shows which reasons turn into customers. Store examples are fictional.",
};

export const evolution = {
  eyebrow: "How it evolved",
  headline: ["Three versions."] as Headline,
  versions: [
    {
      tag: "v1",
      title: "Local visit log",
      body: "One long form that held every detail of a visit, saved only on the rep’s own device. A richer memo, not yet a system.",
    },
    {
      tag: "v2",
      title: "A shared log for the team",
      body: "Connected the form to Airtable so every entry syncs to a remote server. One link, built so the whole team could log to the same place.",
    },
    {
      tag: "v3",
      title: "Action-first redesign",
      body: "Reworked the UI around what matters first: priority up front, and next steps as a checklist reps tick off.",
    },
  ],
};

export const v1 = {
  eyebrow: "v1 · Visit log form",
  headline: ["From a memo", "to one long form."] as Headline,
  lead: "The first version put every part of a visit into one long form: who we met, what we showed, how the store reacted, the main objection, the pipeline stage, the priority, and the next action. Entries were saved only on the rep’s device.",
  screen: {
    file: "v1-form.png",
    alt: "v1 form: pipeline stage, priority P1 to P4, next action, due date and additional notes on one long screen",
    title: "One long form",
    text: "Visit details, pipeline, priority, and next action all lived in one long form, about three screens per store.",
  },
  lesson: {
    title: "What v1 taught me",
    text: "Tapping tags instead of typing made reactions and objections countable for the first time. But reaction, stage, and priority were picked separately, so a hot lead with the decision maker could still be saved as P2. And entries never left my phone.",
  },
};

export const v2 = {
  eyebrow: "v2 · Shipped",
  headline: ["From one phone", "to one shared database."] as Headline,
  body: [
    "I connected the form to Airtable so every entry syncs to a remote server, and shared it as one link, built so the whole team could log to the same database. Then I added a searchable list, a detail view, editing, and qualification fields: current photo method, monthly SKU volume, recommended demo focus, and a status from New lead to Closed.",
    "I was its only user for three months, and logging real stores showed what the form alone could not.",
  ],
  diagram: {
    file: "v2-diagram.png",
    alt: "Diagram: me and two future reps use one shared link, a mobile web app on Netlify, which writes to one Airtable database built so every rep could log in sync. Caption: v1 lived on one phone. v2 was built for the whole team, but in practice I was its only user.",
  },
  screens: [
    {
      file: "v2-businesses.png",
      title: "Businesses",
      text: "Every logged store in one searchable list, with priority and status on each row.",
    },
    { file: "v2-new.png", title: "New business", text: "One long form: 19 fields in 7 sections, from brand to personal notes." },
    {
      file: "v2-detail.png",
      title: "Detail",
      text: "Qualification and context for one store, with Edit and Delete at the bottom.",
    },
    { file: "v2-edit.png", title: "Edit", text: "The same form, prefilled. Saving writes straight back to Airtable." },
  ],
  caption: "v2, rebuilt here with fictional stores. The live app runs on Netlify and Airtable.",
};

export const outcome = {
  eyebrow: "Outcome",
  headline: ["Three months in the field.", "Enough to rethink the company CRM."] as Headline,
  lead: "The existing CRM gave every interested store the same label. The reasons behind that interest were the missing data, and they became the case for change.",
  metrics: [
    { label: "Field use", value: "3 months", text: "Used by me alone, between store visits." },
    {
      label: "Stores logged",
      value: "20+",
      text: "Each with the visit’s reaction, pain point, objections, and next step.",
    },
    {
      label: "Decision",
      tag: "Agreed",
      value: "CRM rebuild",
      text: "My manager agreed the existing CRM couldn’t tell one “interested” from another, and said he’d rebuild it around my categories. I left before it was built.",
    },
    {
      label: "Decision",
      tag: "Approved",
      value: "Paid pilot",
      text: "The “not now” pattern led to a small-batch pilot with hands-on support and human image review, approved internally.",
    },
  ],
};

export const findings = {
  eyebrow: "What using v2 taught me",
  headline: ["Six problems", "that only showed up in real use."] as Headline,
  items: [
    {
      title: "The list didn’t say what to do next",
      problem: "Most stores showed the same “Contacted” badge, so the list couldn’t guide the day.",
      fix: "Lead each card with the next action and its due date.",
    },
    {
      title: "Priority was shown twice",
      problem: "A color dot and a “P1” label carried the same information.",
      fix: "Keep one tag and use the space for the next action.",
    },
    {
      title: "Last contact was free text",
      problem: "“Follow-up meeting after walk-in, Jun 10” can’t be sorted or trigger a reminder.",
      fix: "Split it into a date picker and a contact-type choice.",
    },
    {
      title: "Multi-select looked like single-select",
      problem:
        "Category and next step allowed several picks, but the tags looked single-choice, and the detail screen showed raw text: “Womenswear,Denim,Activewear”.",
      fix: "Selected tags show a checkmark, and the detail screen shows them as tags too.",
    },
    {
      title: "Delete was as loud as Edit",
      problem: "Two equal buttons, and Delete permanently removes the Airtable record.",
      fix: "Move Delete into an overflow menu; prefer Archive.",
    },
    {
      title: "Each visit overwrote the last",
      problem: "One “last contact” field meant the history of a store was lost.",
      fix: "One record per visit, shown as a timeline.",
    },
  ],
};

export const decisions = {
  eyebrow: "Key design decisions",
  headline: ["Optimize for the next action.", "Not the record."] as Headline,
  items: [
    {
      title: "Show actions, not stores",
      text: "Rows read “Send demo samples” over “Ridgeline Denim · Sam,” grouped Overdue → Today → In 3 days → In 2 weeks → Later.",
    },
    {
      title: "Essentials now, details later",
      text: "3 required fields, down from 19 in v2. Reasons and objections are one tap; address and SKU volume move to Edit.",
    },
    {
      title: "Suggest priority, don’t ask for it",
      text: "Decision maker + interest sets P1–P4 (Yes + High = P1), with the reason shown under it. The rep can override.",
    },
    {
      title: "Remember every visit",
      text: "Every visit is a dated record, not an overwrite, so the next rep sees each past reaction and objection.",
    },
    {
      title: "Prevent duplicates while typing",
      text: "Typing “Ridge” shows Ridgeline Denim first, so a revisit adds a visit instead of a second store.",
    },
  ],
};

export const v3 = {
  eyebrow: "v3 · Redesign",
  headline: ["Five screens, one flow.", "See the day, log the visit, act."] as Headline,
  featured: [
    {
      file: "v3-today.png",
      title: "Today",
      text: "Follow-ups in five due-date groups. Tap the ring to finish one; its color is the priority.",
    },
    {
      file: "v3-log-visit.png",
      title: "Log visit",
      text: "Only brand, next step, and due date are required; visit details fold away until needed. Typing “Ridge” finds Ridgeline Denim before a duplicate is made.",
    },
  ],
  more: [
    {
      file: "v3-detail.png",
      title: "Business detail",
      text: "Call, email, map, or Instagram in one tap. The overdue action sits on top, with Mark done.",
    },
    {
      file: "v3-edit.png",
      title: "Edit business",
      text: "Product (multi) and business type (one) are split, and checkboxes show which is which.",
    },
    {
      file: "v3-new-business.png",
      title: "New business",
      text: "For leads met before a visit. Name only, then straight into the first follow-up.",
    },
  ],
};

export const liveApp = {
  eyebrow: "Try it",
  headline: ["This is the real app.", "Go ahead, log a visit."] as Headline,
  lead: "The v3 you just saw, running live with fictional stores. Add a visit, tick off a follow-up, edit a business. Your changes stay on your device, and Reset brings everything back.",
  tasks: [
    "Log a visit to “Ridgeline Denim”. Notice it finds the existing store first.",
    "Tick off the overdue follow-up at the top and watch the progress card change.",
    "Add a new business from the Businesses tab.",
  ],
  smallPrint: "Built with Next.js and Airtable, deployed on Vercel. In this demo, data is stored only in your browser.",
};

export const data = {
  eyebrow: "What this data could answer",
  headline: ["“Not now” wasn’t always about time.", "Often it was about risk."] as Headline,
  lead: "Splitting interest and objections into fixed options was never the end goal. It turned every visit into a dated row, and dated rows show what a single memo can’t: what keeps happening, and why.",
  field: {
    label: "From the field",
    text: "What I actually heard from stores, and what the pilot proposal was built on.",
    cards: [
      {
        title: "Details had to be exact",
        text: "Buyers relied on precise garment details, so AI output had to match the real product.",
      },
      {
        title: "Switching felt risky",
        text: "Moving from AI samples to full-collection production meant replacing a workflow that already worked.",
      },
      {
        title: "Sometimes it was the calendar",
        text: "Some stores were mid-season or between collections and simply needed a later date.",
      },
    ],
    result: "Led to a paid small-batch pilot with hands-on client support and human image review, approved internally.",
  },
  demo: {
    label: "Demo data",
    text: "The dashboard below shows how the same pattern would surface in the logged data. Fictional records from the live demo.",
    file: "dashboard.png",
    alt: "Objection insights dashboard with demo data: 31 “not now” visits, 65% with no other reason, 5 stores said it twice or more, 4 of 5 later named AI concern, suggested play a small-batch pilot.",
  },
};

export const next = {
  eyebrow: "What’s next",
  headline: ["Same visit.", "Now it tells you what’s next."] as Headline,
  beforeAfter: [
    {
      before: "“Interested” was one label for every store.",
      after: "Why they’re interested is picked from preset tags, so the same label splits by reason.",
    },
    {
      before: "What we showed, their reaction, and objections were buried in a memo.",
      after: "Objections and the next step are their own fields, ready to sort and count.",
    },
    { before: "The next step lived in my head.", after: "Today opens on what’s due, with overdue follow-ups first." },
    { before: "Every store looked equally urgent.", after: "Priority is suggested from decision maker and interest level." },
    { before: "A long form, hard to finish between stores.", after: "Three required fields: business, next step, due date." },
  ],
  test: {
    title: "How I’ll test v3",
    body: "v3 hasn’t been tested yet. Next, 3–5 people with field sales experience log the same store visit in v2 and in v3, without help. These are the numbers I’ll report:",
    columns: ["Metric", "Compare", "Result"],
    rows: [
      ["Time to log one visit", "v2 vs. v3", "To be measured"],
      ["Saved a visit without help", "e.g. 4 of 5 people", "To be measured"],
      ["Time to find today’s to-dos", "v2 list vs. v3 Today", "To be measured"],
    ],
  },
  differently: {
    title: "What I’d do differently",
    items: [
      "I was the only user for 3 months, so every field fit how I sell. I surveyed the other reps after v2; next time I’d ask before v1.",
      "v1 asked for reaction, stage, and priority separately, and they clashed. I’d set the fields and their rules before the form.",
      "My manager was convinced by 20+ stores split by reason, not by the screens. I’d put the data in front of him weeks earlier.",
    ],
  },
};

export const FICTIONAL_NOTE = "All business names, people, and notes shown are fictional.";

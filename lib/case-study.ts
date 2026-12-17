// Field Sales CRM case study, transcribed from content/case-study.md (the source of truth).
// Layout notes in [brackets] there became structure here. Do not edit facts in this file only:
// change content/case-study.md first, then mirror it here.

export type Headline = readonly [string, string];

export const hero = {
  eyebrow: "Case study · Internal B2B tool · Mobile",
  headline: ["A field CRM", "for walk-in sales."] as Headline,
  lead: "Turning in-store conversations into follow-ups reps act on, and into clean data the company can sync to its internal CRM.",
  meta: [
    { label: "Role", value: "Product design" },
    { label: "Users", value: "Walk-in sales reps" },
    { label: "Tools", value: "Figma · Airtable · Next.js · Vercel" },
    { label: "Timeline", value: "Jun – Sep 2026" },
  ],
  codeUrl: "https://github.com/dianakim-design/field-sales-crm",
};

export const problem = {
  eyebrow: "The problem",
  headline: ["We knew who we met.", "Not what happened."] as Headline,
  body: [
    "Our sales team walked into wholesale stores in LA’s Fashion District, one after another. Each visit was a short, in-person pitch, and the next store was a few doors away.",
    "Our internal CRM tracked the basics for each store: the visit date, business info, whether we met the decision maker, the date of the last follow-up, and a short free-text memo.",
    "What it couldn’t hold was the story of each visit: what we showed, how they reacted, why they hesitated, and what to do next. The memo caught fragments, but it couldn’t be sorted, filtered, or counted, so the rest lived in reps’ heads. I built a tool to capture it.",
  ],
  card: {
    title: "Before · Old CRM record",
    rows: [
      { label: "Visit date", value: "Dec 4, 2026" },
      { label: "Business info", value: "Ridgeline Denim · Wholesale · (213) 555-0142" },
      { label: "Decision maker?", value: "Yes" },
      { label: "Last follow-up", value: "Nov 28, 2026" },
      { label: "Memo", value: "“talked w/ owner, liked samples, price?? follow up next wk”" },
    ],
    missing: ["Why they’re interested", "What we showed", "Their reaction", "Objections", "Next step"],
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
  headline: ["Three versions.", "Each one fixing the last."] as Headline,
  versions: [
    {
      tag: "v1",
      title: "Local visit log",
      body: "One long form that held every detail of a visit, saved only on the rep’s own device. A richer memo, not yet a system.",
      takeaway: "Structured, but stuck on one phone.",
    },
    {
      tag: "v2",
      title: "One shared database",
      body: "Connected the form to Airtable so every entry syncs to a server. One link, built so the whole team could log to the same place.",
      takeaway: "A month of real use exposed gaps in the list and the fields.",
    },
    {
      tag: "v3",
      title: "Action-first redesign",
      body: "Reworked the UI around what matters first: priority up front, and next steps as a checklist reps tick off.",
      takeaway: "Designed and built after I left. Testing next.",
    },
  ],
};

export const v1 = {
  eyebrow: "v1 · Visit log form",
  headline: ["From a memo", "to one long form."] as Headline,
  lead: "The first version put every part of a visit into one long form: who we met, what we showed, how the store reacted, the main objection, the pipeline stage, the priority, and the next action. Entries were saved only on the rep’s device.",
  images: [
    { file: "v1-01.png", alt: "v1 form, business info: store name, area, open time, address, phone, email, Instagram and business type chips" },
    { file: "v1-02.png", alt: "v1 form, contact and visit: decision maker, what we showed, reaction, pain point and objection chips" },
    { file: "v1-03.png", alt: "v1 form, follow-up: pipeline stage, priority P1 to P4, next action, due date and notes" },
  ],
  notes: [
    { label: "What worked", text: "Chips made reactions, objections, and next steps countable for the first time." },
    {
      label: "What didn’t",
      text: "Entries stayed on one device, so no one else saw them. And three screens of fields is a lot between store visits.",
    },
    {
      label: "Hidden conflict",
      text: "Reaction, pipeline stage, and priority overlapped. A visit with the decision maker and strong interest could still be saved as P2.",
    },
  ],
};

export const v2 = {
  eyebrow: "v2 · Shipped",
  headline: ["From one phone", "to one shared database."] as Headline,
  body: [
    "I connected the form to Airtable so every entry syncs to a server, and shared it as one link, built so the whole team could log to the same database. Then I added a searchable list, a detail view, editing, and qualification fields: current photo method, monthly SKU volume, recommended demo focus, and a status from New lead to Closed.",
    "A month of logging real stores showed what the form alone could not.",
  ],
  diagram: {
    file: "v2-diagram.png",
    alt: "Diagram: Rep A, Rep B and Rep C use one shared link, a mobile web app on Netlify, which writes to one Airtable database built for every rep to log in sync. Caption: v1 lived on one phone. v2 was built to put every rep’s visits in one place.",
    caption: "v1 lived on one phone. v2 was built to put every rep’s visits in one place.",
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
  headline: ["One month in the field.", "Enough to rethink the company CRM."] as Headline,
  lead: "The existing CRM gave every interested store the same label. The reasons behind that interest were the missing data, and they became the case for change.",
  metrics: [
    { label: "Field use", value: "1 month", text: "Every walk-in visit logged, between stores." },
    {
      label: "Stores logged",
      value: "40–50",
      text: "Each saved with the reason behind the interest, not just the interest.",
    },
    {
      label: "Decision",
      tag: "Approved",
      value: "CRM rebuild",
      text: "My manager agreed the existing CRM couldn’t tell one “interested” from another, and approved rebuilding it around my categories.",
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
        "Category and next step allowed several picks, but the chips gave no hint, and detail showed “Womenswear,Denim,Activewear”.",
      fix: "Checkbox chips for multi-select; chips in detail too.",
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
      text: "Today is a list of follow-ups grouped into Overdue, Today, and This week. Each row is an action with a store underneath, and a progress bar shows how much of the day is done.",
    },
    {
      title: "Essentials now, details later",
      text: "Logging a visit needs only three things: the business, the next step, and its due date. Decision maker, interest, reasons, and objections are a tap each, and profile fields move to the Edit screen.",
    },
    {
      title: "Suggest priority, don’t ask for it",
      text: "Priority is calculated from decision maker + reaction, shown with its reason, and can be changed. This removes the P1/P2 conflict from v1.",
    },
    {
      title: "Remember every visit",
      text: "Each visit is its own record on a timeline, so the next rep sees the full history before walking in.",
    },
    {
      title: "Prevent duplicates while typing",
      text: "Typing a store name surfaces existing matches, so a revisit becomes a new visit, not a second store.",
    },
  ],
};

export const v3 = {
  eyebrow: "v3 · Redesign",
  headline: ["Four screens, one flow.", "See the day, log the visit, act."] as Headline,
  screens: [
    {
      file: "v3-today.png",
      title: "Today",
      text: "A to-do list of follow-ups, not a list of stores. Tap the ring to complete; color shows priority.",
    },
    {
      file: "v3-log-visit.png",
      title: "Log visit",
      text: "A sheet over the current screen. It asks why the store is interested, finds existing stores first, and suggests priority.",
    },
    {
      file: "v3-detail.png",
      title: "Business detail",
      text: "One-tap contact, the next action on top, details in one group, and every visit in the activity log.",
    },
    {
      file: "v3-edit.png",
      title: "Edit business",
      text: "Product and business type are split. Last contact is a real date. Checkboxes mark multi-select.",
    },
  ],
};

export const liveApp = {
  eyebrow: "Try it",
  headline: ["This is the real app.", "Go ahead, log a visit."] as Headline,
  lead: "The v3 you just saw, running live with fictional stores. Add a visit, tick off a follow-up, edit a business. Your changes stay on your device, and Reset brings everything back.",
  tasks: [
    "Log a visit to “Ridgeline Denim”. Notice it finds the existing store first.",
    "Tick off an overdue follow-up and watch the progress card change.",
    "Open a business and edit its photo method.",
  ],
  smallPrint: "Built with Next.js and Airtable, deployed on Vercel. In this demo, data is stored only in your browser.",
};

export const data = {
  eyebrow: "Built for the CRM sync",
  headline: ["Clean data is a feature.", "Not a side effect."] as Headline,
  lead: "The tool also feeds the company’s internal CRM later. So every field that matters is a date, a fixed option, or its own record.",
  diagram: {
    file: "data-model.png",
    alt: "Entity diagram: Business (name, product list, type, photo method, SKU range) links to Contacts (name, role, decision maker), Visits (date, type, reaction, objections, note) and Next action (action, due date, status)",
  },
  entities: [
    { name: "Business", fields: "name · product[] · type · photo method · SKU range" },
    { name: "Contacts", fields: "name · role · decision maker: bool" },
    { name: "Visits", fields: "date · type · reaction · objections[] · note" },
    { name: "Next action", fields: "action · due date · status" },
  ],
  table: {
    columns: ["Field", "v2", "v3"],
    rows: [
      ["Last contact", "Free text", "Date + contact type"],
      ["Category", "One mixed list", "Product (multi) + business type (one)"],
      ["Priority", "Picked by hand", "Suggested from rules, editable"],
      ["Next step", "No date", "Action + due date"],
      ["Visit history", "Overwritten", "One record per visit"],
    ],
  },
};

export const next = {
  eyebrow: "What’s next",
  headline: ["Same visit.", "Now it tells you what’s next."] as Headline,
  beforeAfter: [
    {
      before: "“Interested” was one label for every store.",
      after: "Why they’re interested is picked from chips, so the same label splits by reason.",
    },
    {
      before: "What we showed, their reaction, and objections were buried in a memo.",
      after: "Objections and the next step are their own fields, ready to sort and count.",
    },
    { before: "The next step lived in my head.", after: "Today opens on what’s due, with overdue follow-ups first." },
    { before: "Every store looked equally urgent.", after: "Priority is suggested from decision maker and interest level." },
    { before: "A long form, hard to finish between stores.", after: "Three required fields: business, next step, due date." },
  ],
  body: "v3 is designed so someone else can log a visit without me explaining it. Next, a 5-person usability test checks exactly that, then a 2-week field pilot shows whether the reasons change what reps do next.",
  differently: {
    title: "What I’d do differently",
    items: [
      "I was the user, which made the problem easy to see and easy to over-fit. I’d bring in other reps sooner.",
      "Model the data before the form. The reasons were the data all along.",
      "The categories made the case to my manager, not the screens.",
    ],
  },
};

export const FICTIONAL_NOTE = "All business names, people, and notes shown are fictional.";

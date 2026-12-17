// Site-wide facts. Edit CONTACT_EMAIL before going live.

export const SITE = {
  name: "Diana Kim",
  tagline: "Product designer who builds the tools she designs.",
  github: "https://github.com/dianakim-design",
  /** Placeholder: replace with your email address. */
  email: "your.name@example.com",
} as const;

/** The public sandbox of the app. Set in Vercel (and .env.local for local work). */
export const DEMO_URL = process.env.NEXT_PUBLIC_DEMO_URL?.trim() || null;

/** Absolute site URL for Open Graph images. Vercel sets the production host at build time. */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const CASE_STUDIES = [
  {
    slug: "field-sales-crm",
    eyebrow: "Case study · Internal B2B tool · Mobile",
    title: ["A field CRM", "for walk-in sales."],
    summary:
      "Turning in-store conversations into follow-ups reps act on, and into clean data the company can sync to its internal CRM.",
    image: "v3-today.png",
    imageAlt: "Today screen of the Field Sales CRM: follow-ups grouped into Overdue, Today and This week",
  },
] as const;

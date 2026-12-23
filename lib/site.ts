// Site-wide facts.

export const SITE = {
  name: "Diana Kim",
  tagline: "Product designer who builds the tools she designs.",
  linkedin: "https://www.linkedin.com/in/diana-kim-13698a321/",
} as const;

/** The public sandbox of the app. NEXT_PUBLIC_DEMO_URL can override it; otherwise the live demo is used. */
export const DEMO_URL: string = process.env.NEXT_PUBLIC_DEMO_URL?.trim() || "https://field-sales-crm-demo.vercel.app";

/** Absolute site URL for Open Graph images. Vercel sets the production host at build time. */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

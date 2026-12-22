import { hero } from "@/lib/case-study";
import { heroImage, OG_SIZE } from "@/lib/og";
import { SITE } from "@/lib/site";

// Share image for every page: the case study hero.
export const alt = "A field CRM internal tool for walk-in sales";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return heroImage({ lines: hero.headline, footer: SITE.name });
}

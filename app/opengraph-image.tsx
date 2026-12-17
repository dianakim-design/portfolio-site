import { hero } from "@/lib/case-study";
import { heroImage, OG_SIZE } from "@/lib/og";
import { SITE } from "@/lib/site";

// Share image for every page: the case study hero.
export const alt = "Field Sales CRM case study: a field CRM for walk-in sales";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return heroImage({ eyebrow: hero.eyebrow, lines: hero.headline, footer: SITE.name });
}

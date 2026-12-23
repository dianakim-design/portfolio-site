import type { ReactNode } from "react";

export type Tone = "cream" | "mist" | "dark";

const TONES: Record<Tone, string> = {
  cream: "bg-page text-ink",
  mist: "bg-rose-mist text-ink",
  dark: "bg-ink-bg text-page",
};

/** Vertical gap between the blocks of a section (TYPE_SPEC: 40, 48 in Insight, 56 in Hero, Outcome, Next). */
const GAPS = { base: "gap-gap", md: "gap-gap-md", lg: "gap-gap-lg" } as const;

/**
 * A full-width band. Padding 120 x 160 at 1440 (96 x 48 tablet, 72 x 20 phone), content up to 1120.
 * Direct children are stacked with the section gap.
 */
export function Section({
  id,
  tone = "cream",
  gap = "base",
  labelledBy,
  className = "",
  children,
}: {
  id?: string;
  tone?: Tone;
  gap?: keyof typeof GAPS;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${TONES[tone]} px-section-x py-section-y ${className}`}>
      <div className={`mx-auto flex max-w-content flex-col ${GAPS[gap]}`}>{children}</div>
    </section>
  );
}

/** 6px coral dot, 8px gap, 12px medium uppercase with 0.12em tracking. */
export function Eyebrow({ children, tone = "cream" }: { children: ReactNode; tone?: Tone }) {
  return (
    <p
      className={`flex items-center gap-2 text-label font-medium tracking-eyebrow uppercase ${
        tone === "dark" ? "text-page/70" : "text-ink-medium"
      }`}
    >
      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rose" />
      {children}
    </p>
  );
}

/** Keeps hyphenated words like "walk-in" whole when a line wraps on a narrow screen. */
function KeepHyphens({ text }: { text: string }) {
  return text.split(/(\S*-\S*)/).map((part, i) =>
    part.includes("-") ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * One clause per line, the last one coral.
 * Hero: 64/68 on every line, -0.04em; earlier lines SemiBold white, the last Medium #F0907B.
 * Section: 44/47, line 1 SemiBold -0.035em; line 2 -0.03em, Medium coral on light, SemiBold bright coral on dark.
 * A single line is SemiBold coral (04 Evolution).
 */
export function Headline({
  lines,
  id,
  as: Tag = "h2",
  variant = "section",
  tone = "cream",
}: {
  lines: readonly string[];
  id?: string;
  as?: "h1" | "h2";
  variant?: "hero" | "section";
  tone?: Tone;
}) {
  const dark = tone === "dark";
  const last = lines.length - 1;
  const look = (i: number) => {
    if (variant === "hero") return i === last ? "font-medium text-rose-bright" : "font-semibold text-white";
    // A one-line headline is ink (cream on dark), like the first line of a two-line one.
    if (i < last || last === 0) return `font-semibold tracking-headline ${dark ? "text-page" : "text-ink"}`;
    const weight = dark || last === 0 ? "font-semibold" : "font-medium";
    return `${last === 0 ? "tracking-headline" : "tracking-headline-2"} ${weight} ${dark ? "text-rose-bright" : "text-rose"}`;
  };
  return (
    <Tag id={id} className={`text-balance ${variant === "hero" ? "text-hero tracking-hero" : "text-headline"}`}>
      {lines.map((line, i) => (
        <span key={line} className={`block ${look(i)}`}>
          <KeepHyphens text={line} />{" "}
        </span>
      ))}
    </Tag>
  );
}

/** Section lead 20/32 (hero lead 22/34), max width 840. */
export function Lead({
  children,
  tone = "cream",
  hero = false,
  width,
}: {
  children: ReactNode;
  tone?: Tone;
  hero?: boolean;
  /** Max width in px where Figma wraps differently from 840. */
  width?: number;
}) {
  const color = hero ? "text-ink-soft" : tone === "dark" ? "text-page/70" : "text-ink-muted";
  // The hero lead wraps at 760 in Figma (docs/reference/01 Hero.png); section leads at 840.
  return <p style={{ maxWidth: width }} className={`${hero ? "max-w-[760px] text-lead-hero" : "max-w-lead text-lead"} ${color}`}>{children}</p>;
}

/** Header block: eyebrow, 16, headline, 16, lead. */
export function SectionHead({
  id,
  eyebrow,
  headline,
  lead,
  leadWidth,
  tone = "cream",
}: {
  id: string;
  eyebrow: string;
  headline: readonly string[];
  lead?: string;
  leadWidth?: number;
  tone?: Tone;
}) {
  return (
    <header className="flex flex-col gap-head">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <Headline id={id} lines={headline} tone={tone} />
      {lead && <Lead tone={tone} width={leadWidth}>{lead}</Lead>}
    </header>
  );
}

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
 * Two clauses on two lines.
 * Hero: 72/76, line 1 SemiBold white, line 2 Medium #F0907B, -0.04em.
 * Section: 44/47, line 1 SemiBold -0.035em; line 2 -0.03em, Medium coral on light, SemiBold bright coral on dark.
 */
export function Headline({
  lines,
  id,
  as: Tag = "h2",
  variant = "section",
  tone = "cream",
}: {
  lines: readonly [string, string];
  id?: string;
  as?: "h1" | "h2";
  variant?: "hero" | "section";
  tone?: Tone;
}) {
  const dark = tone === "dark";
  if (variant === "hero") {
    return (
      <Tag id={id} className="text-hero tracking-hero text-balance">
        <span className="block font-semibold text-white">
          <KeepHyphens text={lines[0]} />
        </span>{" "}
        <span className="block font-medium text-rose-bright">
          <KeepHyphens text={lines[1]} />
        </span>
      </Tag>
    );
  }
  return (
    <Tag id={id} className="text-headline text-balance">
      <span className={`block font-semibold tracking-headline ${dark ? "text-page" : "text-ink"}`}>
        <KeepHyphens text={lines[0]} />
      </span>{" "}
      <span
        className={`block tracking-headline-2 ${dark ? "font-semibold text-rose-bright" : "font-medium text-rose"}`}
      >
        <KeepHyphens text={lines[1]} />
      </span>
    </Tag>
  );
}

/** Section lead 20/32 (hero lead 22/34), max width 840. */
export function Lead({ children, tone = "cream", hero = false }: { children: ReactNode; tone?: Tone; hero?: boolean }) {
  const color = hero ? "text-ink-soft" : tone === "dark" ? "text-page/70" : "text-ink-muted";
  // The hero lead wraps at 760 in Figma (docs/reference/01 Hero.png); section leads at 840.
  return <p className={`${hero ? "max-w-[760px] text-lead-hero" : "max-w-lead text-lead"} ${color}`}>{children}</p>;
}

/** Header block: eyebrow, 16, headline, 16, lead. */
export function SectionHead({
  id,
  eyebrow,
  headline,
  lead,
  tone = "cream",
}: {
  id: string;
  eyebrow: string;
  headline: readonly [string, string];
  lead?: string;
  tone?: Tone;
}) {
  return (
    <header className="flex flex-col gap-head">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <Headline id={id} lines={headline} tone={tone} />
      {lead && <Lead tone={tone}>{lead}</Lead>}
    </header>
  );
}

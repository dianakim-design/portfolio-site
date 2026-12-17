import type { ReactNode } from "react";

export type Tone = "cream" | "mist" | "dark";

const TONES: Record<Tone, string> = {
  cream: "bg-page text-ink",
  mist: "bg-rose-mist text-ink",
  dark: "bg-ink text-page",
};

/** A full-width band of the case study. Content sits in a 1120px column. */
export function Section({
  id,
  tone = "cream",
  labelledBy,
  children,
}: {
  id?: string;
  tone?: Tone;
  labelledBy?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${TONES[tone]} py-20 md:py-28`}>
      <div className="mx-auto max-w-[1120px] px-5 md:px-10">{children}</div>
    </section>
  );
}

/** 6px coral dot + small caps label. */
export function Eyebrow({ children, tone = "cream" }: { children: ReactNode; tone?: Tone }) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.08em] uppercase ${
        tone === "dark" ? "text-ink-soft" : "text-ink-muted"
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

/** Two clauses on two lines; the second line is coral. */
export function Headline({
  lines,
  id,
  as: Tag = "h2",
  size = "section",
}: {
  lines: readonly [string, string];
  id?: string;
  as?: "h1" | "h2";
  size?: "hero" | "section" | "compact";
}) {
  return (
    <Tag
      id={id}
      className={`mt-5 font-bold tracking-[-0.025em] text-balance ${
        size === "hero"
          ? "text-[38px] leading-[1.04] min-[400px]:text-[44px] sm:text-[64px] lg:text-[84px]"
          : size === "compact"
            ? "text-[34px] leading-[1.08] sm:text-[44px] lg:text-[40px] xl:text-[46px]"
            : "text-[34px] leading-[1.08] sm:text-[44px] lg:text-[50px] xl:text-[56px]"
      }`}
    >
      <span className="block">
        <KeepHyphens text={lines[0]} />
      </span>{" "}
      <span className="block text-rose">
        <KeepHyphens text={lines[1]} />
      </span>
    </Tag>
  );
}

export function Lead({ children, tone = "cream" }: { children: ReactNode; tone?: Tone }) {
  return (
    <p
      className={`mt-6 max-w-[720px] text-lg leading-relaxed md:text-xl ${
        tone === "dark" ? "text-dim" : "text-ink-medium"
      }`}
    >
      {children}
    </p>
  );
}

/** Section heading block: eyebrow, two-line headline, optional lead. */
export function SectionHead({
  id,
  eyebrow,
  headline,
  lead,
  tone = "cream",
  size = "section",
}: {
  id: string;
  eyebrow: string;
  headline: readonly [string, string];
  lead?: string;
  tone?: Tone;
  size?: "section" | "compact";
}) {
  return (
    <header>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <Headline id={id} lines={headline} size={size} />
      {lead && <Lead tone={tone}>{lead}</Lead>}
    </header>
  );
}

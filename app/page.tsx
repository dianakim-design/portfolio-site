import type { Metadata } from "next";
import { PhoneFrame } from "@/components/phone-frame";
import { PhoneRow } from "@/components/phone-row";
import { buttonClasses } from "@/components/button";
import { Eyebrow, Headline, Lead, Section, SectionHead } from "@/components/section";
import { Shot } from "@/components/shot";
import {
  data,
  decisions,
  evolution,
  findings,
  hero,
  insight,
  liveApp,
  next,
  outcome,
  problem,
  v1,
  v2,
  v3,
} from "@/lib/case-study";
import { DEMO_URL, SITE } from "@/lib/site";

const TITLE = `A field CRM for walk-in sales — ${SITE.name}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: hero.lead,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE.name, title: TITLE, description: hero.lead, url: "/" },
};

const LIVE_ID = "live-app";

/** The site is one case study, so the home page is the case study itself. */
export default function Home() {
  return (
    <article>
      <Hero />
      <Problem />
      <Insight />
      <Evolution />
      <V1 />
      <V2 />
      <Outcome />
      <Findings />
      <Decisions />
      <V3 />
      <LiveApp />
      <DataSection />
      <Next />
    </article>
  );
}

/* 01 Hero [dark]: 120 top, bottom equals the 56 gap, no divider under the meta row. */
function Hero() {
  return (
    <Section tone="dark" gap="lg" labelledBy="hero-title" className="pb-gap-lg!">
      <header className="flex flex-col gap-head">
        <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
        <Headline id="hero-title" as="h1" variant="hero" tone="dark" lines={hero.headline} />
        <Lead hero>{hero.lead}</Lead>
      </header>
      <div className="flex flex-wrap gap-3">
        <a href={`#${LIVE_ID}`} className={buttonClasses("primary", "dark")}>
          Try the live app
        </a>
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 md:flex md:flex-wrap md:gap-x-meta">
        {hero.meta.map((m) => (
          <div key={m.label} className="flex flex-col gap-2">
            <dt className="text-label tracking-label text-ink-soft uppercase">{m.label}</dt>
            <dd className="text-meta-value font-medium text-white">{m.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* Small uppercase card label (meta label style). */
const LABEL = "text-label font-medium tracking-label uppercase";

/* 02 Problem (LAYOUT_SPEC exact): text 616 | gap 64 | card 440, centered to each other. */
function Problem() {
  return (
    <Section tone="cream" labelledBy="problem-title">
      <div className="grid gap-gap lg:grid-cols-[minmax(0,616px)_440px] lg:items-center lg:justify-between lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>{problem.eyebrow}</Eyebrow>
          <Headline id="problem-title" lines={problem.headline} />
          {problem.body.map((p) => (
            <p key={p} className="text-body text-ink-muted">
              {p}
            </p>
          ))}
        </div>
        <figure className="flex flex-col gap-3.5 rounded-panel border border-line bg-surface p-7">
          <figcaption className="text-label font-medium tracking-label text-ink-soft uppercase">{problem.card.title}</figcaption>
          <dl className="contents">
            {problem.card.rows.map((row) => (
              <div key={row.label} className="flex flex-col gap-1.5">
                <dt className="text-caption text-ink-muted">{row.label}</dt>
                <dd className="rounded-field bg-card px-3.5 py-3 text-small text-ink">{row.value.replace(/[“”]/g, "")}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-2 pt-1.5">
            <p className="text-label font-semibold text-rose">MISSING</p>
            <ul className="flex flex-wrap gap-1.5">
              {problem.card.missing.map((tag) => (
                <li key={tag} className="dash-tag rounded-tag px-2.5 py-[5px] text-caption text-rose">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </div>
    </Section>
  );
}

/*
 * 03 Insight (docs/reference/03 Insight.png): Before panel 280 | arrow 68 | After table.
 * On desktop the two cards share row tracks (subgrid), so each store lines up with its row.
 */
function Insight() {
  const rows = insight.after.rows;
  return (
    <Section tone="mist" gap="md" labelledBy="insight-title">
      <SectionHead id="insight-title" eyebrow={insight.eyebrow} headline={insight.headline} lead={insight.lead} />

      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[280px_68px_minmax(0,1fr)] lg:grid-rows-[auto_repeat(3,auto)] lg:gap-0">
        {/* Before: tan panel, no border */}
        <div className="overflow-hidden rounded-panel bg-card lg:row-span-4 lg:grid lg:grid-rows-subgrid">
          <div className="p-5">
            <p className="text-label font-medium tracking-label text-ink-soft uppercase">{insight.before.title}</p>
            <h3 className="mt-1 text-card font-semibold text-ink">{insight.before.subtitle}</h3>
          </div>
          {insight.before.stores.map((store) => (
            <div key={store.name} className="border-t border-line p-5">
              <p className="text-small font-semibold text-ink">{store.name}</p>
              <p className="text-caption text-ink-muted">{store.kind}</p>
              <span className="mt-2.5 inline-block rounded-md border border-line bg-surface px-2.5 py-1 text-caption text-ink-medium">
                {store.label}
              </span>
            </div>
          ))}
        </div>

        <span aria-hidden className="hidden self-center justify-self-center text-title-md text-ink lg:row-span-4 lg:block">
          →
        </span>

        {/* After: white card with a tan column header */}
        <div className="overflow-hidden rounded-panel border border-line bg-surface lg:row-span-4 lg:grid lg:grid-rows-subgrid">
          <div>
            <div className="p-5">
              <p className="text-label font-semibold tracking-label text-ink uppercase">{insight.after.title}</p>
              <h3 className="mt-1 text-card font-semibold text-ink">{insight.after.subtitle}</h3>
            </div>
            <div className="hidden grid-cols-[minmax(0,172fr)_minmax(0,152fr)_minmax(0,378fr)] gap-4 border-y border-line bg-card px-5 py-3 md:grid">
              {insight.after.columns.map((c) => (
                <span key={c} className="text-label font-medium tracking-label text-ink-medium uppercase">
                  {c}
                </span>
              ))}
            </div>
          </div>
          {rows.map((row, i) => (
            <div
              key={row.why}
              className={`grid gap-3 px-5 py-4 md:grid-cols-[minmax(0,172fr)_minmax(0,152fr)_minmax(0,378fr)] md:gap-4 ${
                i > 0 ? "border-t border-line" : "border-t border-line md:border-t-0"
              }`}
            >
              <p className="text-footnote text-ink-muted md:pt-2.5">
                <span className="mb-1 block text-label font-medium tracking-label text-ink-soft uppercase md:hidden">
                  {insight.after.columns[0]}
                </span>
                {row.why}
              </p>
              <p className="text-footnote text-ink md:pt-2.5">
                <span className="mb-1 block text-label font-medium tracking-label text-ink-soft uppercase md:hidden">
                  {insight.after.columns[1]}
                </span>
                {row.action}
              </p>
              <dl className="flex flex-col gap-1.5">
                {row.focus.map((f) => {
                  const us = f.label === "With us";
                  return (
                    <div key={f.label} className={`rounded-tag px-2.5 py-2.5 ${us ? "bg-rose-soft" : "bg-card"}`}>
                      <dt className={`text-label font-medium uppercase ${us ? "text-rose" : "text-ink-muted"}`}>{f.label}</dt>
                      <dd className={`mt-0.5 text-caption ${us ? "text-ink" : "text-ink-muted"}`}>{f.text}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Formula: three cards joined by → and + */}
        <ol className="flex flex-col gap-2 md:flex-row md:items-center md:gap-0">
          {insight.formula.map((f, i) => (
            <li key={f.term} className="flex flex-col gap-2 md:flex-1 md:flex-row md:items-center md:gap-0">
              {i > 0 && (
                <span aria-hidden className="text-center text-card text-ink-soft md:w-10.5 md:shrink-0">
                  {i === 1 ? "→" : "+"}
                </span>
              )}
              <span
                className={`block flex-1 rounded-chip px-4.5 py-3.5 ${
                  i === 0 ? "bg-ink text-page" : "border border-line bg-surface text-ink"
                }`}
              >
                <span className="block text-small font-semibold">{f.term}</span>
                <span className={`block text-caption ${i === 0 ? "text-page/80" : "text-ink-muted"}`}>{f.meaning}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <p className="max-w-[800px] text-small text-ink-muted">{insight.note}</p>
    </Section>
  );
}

/* 04 Evolution (docs/reference/04 Evolution.png): three open columns, no cards. A version pill
   with a rule running to the column edge, then title, body and takeaway. */
function Evolution() {
  return (
    <Section tone="cream" labelledBy="evolution-title">
      <SectionHead id="evolution-title" eyebrow={evolution.eyebrow} headline={evolution.headline} />
      <ol className="grid gap-10 md:grid-cols-3 md:gap-0">
        {evolution.versions.map((v, i) => (
          <li key={v.tag} className="flex flex-col md:pr-8">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-7.5 items-center rounded-pill px-3 text-footnote ${
                  i === evolution.versions.length - 1 ? "bg-ink text-rose-bright" : "bg-card text-ink"
                }`}
              >
                {v.tag}
              </span>
              <span aria-hidden className="h-px flex-1 bg-line" />
            </div>
            <h3 className="mt-4 text-title-md font-semibold text-ink">{v.title}</h3>
            <p className="mt-3.5 text-card-sm text-ink-muted">{v.body}</p>
            <p className="mt-3 text-footnote font-medium text-ink">{v.takeaway}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* 05 v1 */
function V1() {
  return (
    <Section tone="mist" labelledBy="v1-title">
      <SectionHead id="v1-title" eyebrow={v1.eyebrow} headline={v1.headline} lead={v1.lead} />
      <ul
        aria-label="v1 screens"
        className="swipe-row -mx-section-x flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-section-x pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
      >
        {v1.images.map((img) => (
          <li key={img.file} className="w-[72vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none">
            <div className="overflow-hidden rounded-panel border border-line">
              <Shot file={img.file} alt={img.alt} width={1072} height={1683} sizes="(min-width: 768px) 340px, 300px" />
            </div>
          </li>
        ))}
      </ul>
      {/* Notes: soft cards, the first title in ink, the two problems in coral */}
      <dl className="grid gap-6 md:grid-cols-3">
        {v1.notes.map((n, i) => (
          <div key={n.label} className="rounded-panel bg-page/60 p-6">
            <dt className={`text-title-sm font-semibold ${i === 0 ? "text-ink" : "text-rose"}`}>{n.label}</dt>
            <dd className="mt-3 text-small text-ink-muted">{n.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* 06 v2 */
function V2() {
  return (
    <Section tone="cream" labelledBy="v2-title">
      {/* Text column | 380 diagram, centered to each other (docs/reference/06 v2.png) */}
      <div className="grid gap-gap lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center lg:gap-[60px]">
        <div className="flex flex-col gap-5">
          <Eyebrow>{v2.eyebrow}</Eyebrow>
          <Headline id="v2-title" lines={v2.headline} />
          {v2.body.map((p) => (
            <p key={p} className="text-body text-ink-muted">
              {p}
            </p>
          ))}
        </div>
        {/* The exported diagram already carries its card and caption. */}
        <figure className="mx-auto w-full max-w-[380px]">
          <Shot file={v2.diagram.file} alt={v2.diagram.alt} width={760} height={800} sizes="380px" />
        </figure>
      </div>
      <div className="flex flex-col gap-6">
        <PhoneRow screens={v2.screens} version="v2" width={773} height={1677} />
        <p className="mt-4 text-footnote text-ink-muted">{v2.caption}</p>
      </div>
    </Section>
  );
}

/* 07 Outcome [dark] (56 gap) */
function Outcome() {
  return (
    <Section tone="dark" gap="lg" labelledBy="outcome-title">
      <SectionHead id="outcome-title" tone="dark" eyebrow={outcome.eyebrow} headline={outcome.headline} lead={outcome.lead} />
      <dl className="grid gap-10 md:grid-cols-3 md:gap-12">
        {outcome.metrics.map((m) => (
          <div key={m.label} className="border-t border-page/20 pt-8">
            <dt className="flex items-center gap-2 text-label tracking-label text-ink-soft uppercase">
              {m.label}
              {"tag" in m && m.tag && (
                <span className="rounded-pill border border-rose-bright px-2.5 py-0.5 text-label tracking-normal text-rose-bright normal-case">
                  {m.tag}
                </span>
              )}
            </dt>
            <dd>
              <span className="mt-4 block text-metric font-semibold tracking-metric text-page">{m.value}</span>
              <span className="mt-4 block text-card-sm text-page/70">{m.text}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* 08 Findings */
function Findings() {
  return (
    <Section tone="mist" labelledBy="findings-title">
      <SectionHead id="findings-title" eyebrow={findings.eyebrow} headline={findings.headline} />
      {/* Soft cards, each as tall as its content; the fix sits in a tan box (docs/reference/08 Findings.png) */}
      <ol className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        {findings.items.map((item, i) => (
          <li key={item.title} className="flex flex-col rounded-panel bg-page/60 p-6">
            <span aria-hidden className="text-caption text-rose">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-title-sm font-semibold text-ink">{item.title}</h3>
            <p className="mt-3 text-small text-ink-muted">{item.problem}</p>
            <p className="mt-3 rounded-field bg-card px-3 py-3 text-footnote font-medium text-ink">
              <span aria-hidden>→ </span>
              <span className="sr-only">Fix: </span>
              {item.fix}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* 09 Decisions */
function Decisions() {
  return (
    <Section tone="cream" labelledBy="decisions-title">
      <SectionHead id="decisions-title" eyebrow={decisions.eyebrow} headline={decisions.headline} />
      {/* Number 88 | title 420 | text; a rule above each row, none below the last (docs/reference/09) */}
      <ol>
        {decisions.items.map((d, i) => (
          <li key={d.title} className="grid gap-3 border-t border-line py-8 md:grid-cols-[88px_minmax(0,420px)_minmax(0,1fr)] md:gap-0">
            <span aria-hidden className="text-small text-ink">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-title-lg font-semibold text-ink md:pr-8">{d.title}</h3>
            <p className="text-card-sm leading-[26px] text-ink-muted">{d.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* 10 v3 Screens */
function V3() {
  return (
    <Section tone="mist" labelledBy="v3-title">
      <SectionHead id="v3-title" eyebrow={v3.eyebrow} headline={v3.headline} />
      <PhoneRow screens={v3.screens} version="v3" />
    </Section>
  );
}

/* LIVE APP, right after v3 Screens */
function LiveApp() {
  const tasks = (
    <ol className="flex flex-col gap-4">
      {liveApp.tasks.map((task, i) => (
        <li key={task} className="flex gap-4 rounded-card bg-surface p-5 ring-1 ring-line">
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-rose-soft text-footnote font-semibold text-rose-deep"
          >
            {i + 1}
          </span>
          <span className="pt-1 text-card-sm text-ink">{task}</span>
        </li>
      ))}
    </ol>
  );

  const openButton = DEMO_URL ? (
    <a href={DEMO_URL} target="_blank" rel="noreferrer" className={buttonClasses("primary", "light", "w-full sm:w-auto")}>
      Open the live app
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <button
      type="button"
      disabled
      className="inline-flex h-12 w-full cursor-not-allowed items-center justify-center rounded-pill bg-card px-6 text-small font-medium text-ink-muted sm:w-auto"
    >
      Demo link coming soon
    </button>
  );

  return (
    <Section id={LIVE_ID} tone="cream" labelledBy="live-title">
      <div className="grid gap-gap lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        {/* Desktop: the app itself in a phone frame */}
        {DEMO_URL && (
          <div className="hidden lg:order-1 lg:block">
            <PhoneFrame src={DEMO_URL} title="Field Sales CRM live demo" />
          </div>
        )}
        <div className="flex flex-col gap-gap lg:order-2">
          <SectionHead id="live-title" eyebrow={liveApp.eyebrow} headline={liveApp.headline} lead={liveApp.lead} />
          {/* Mobile, or no demo link yet: one big button */}
          <div className={DEMO_URL ? "lg:hidden" : ""}>{openButton}</div>
          <div>
            <h3 className={`${LABEL} mb-4 text-ink-medium`}>Suggested tasks</h3>
            {tasks}
            <p className="mt-6 text-small text-ink-muted">{liveApp.smallPrint}</p>
            {DEMO_URL && (
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 hidden text-small font-medium text-rose-deep underline-offset-4 hover:underline lg:inline-block"
              >
                Open in a new tab<span className="sr-only"> (live app)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* 11 Data */
function DataSection() {
  return (
    <Section tone="mist" labelledBy="data-title">
      <SectionHead id="data-title" eyebrow={data.eyebrow} headline={data.headline} lead={data.lead} />
      {/* Diagram 464 | gap 48 | table, centered to each other (docs/reference/11 Data.png) */}
      <div className="grid gap-gap lg:grid-cols-[464px_minmax(0,1fr)] lg:items-center lg:gap-12">
        {/* The diagram's labels get too small on a phone, so phones get the same entities as text. */}
        <figure className="hidden md:block">
          <Shot file={data.diagram.file} alt={data.diagram.alt} width={928} height={664} sizes="(min-width: 1024px) 464px, 90vw" />
        </figure>
        <ul className="grid gap-3 md:hidden" aria-label="Entities">
          {data.entities.map((e, i) => (
            <li
              key={e.name}
              className={i === 0 ? "rounded-card bg-ink-bg p-5 text-page" : "ml-6 rounded-card bg-surface p-5 ring-1 ring-line"}
            >
              <p className="text-card font-semibold">{e.name}</p>
              <p className={i === 0 ? "mt-1 text-footnote text-rose-bright" : "mt-1 text-footnote text-ink-muted"}>{e.fields}</p>
            </li>
          ))}
        </ul>
        <div className="overflow-hidden rounded-panel border border-line bg-surface">
          <table className="w-full table-fixed border-collapse text-left text-small">
            <colgroup>
              <col className="w-[34%] md:w-[150px]" />
              <col className="w-[28%] md:w-[150px]" />
              <col />
            </colgroup>
            <thead>
              <tr className="bg-card">
                {data.table.columns.map((c) => (
                  <th key={c} scope="col" className={`${LABEL} px-4 py-3.5 font-normal text-ink-medium sm:px-5`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.table.rows.map(([field, before, after]) => (
                <tr key={field}>
                  <th scope="row" className="px-4 py-3.5 align-top font-semibold text-ink sm:px-5">
                    {field}
                  </th>
                  <td className="px-4 py-3.5 align-top text-ink-muted sm:px-5">{before}</td>
                  <td className="px-4 py-3.5 align-top text-ink sm:px-5">{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}

/* 12 Next [dark] (56 gap) */
function Next() {
  return (
    <Section tone="dark" gap="lg" labelledBy="next-title">
      <SectionHead id="next-title" tone="dark" eyebrow={next.eyebrow} headline={next.headline} />
      {/* Comparison card: soft fill, rules inset from the edges (docs/reference/12 Next.png) */}
      <div className="rounded-panel border border-page/10 bg-page/[0.04] px-6 py-2 md:px-8">
        <div className="hidden grid-cols-[minmax(0,440px)_80px_minmax(0,1fr)] border-b border-page/10 py-6 text-caption md:grid">
          <span className="text-page/70">Before</span>
          <span />
          <span className="text-rose-bright">With v3</span>
        </div>
        <ul className="divide-y divide-page/10">
          {next.beforeAfter.map((row) => (
            <li key={row.before} className="grid gap-2 py-6 md:grid-cols-[minmax(0,440px)_80px_minmax(0,1fr)] md:items-center md:gap-0">
              <p className="text-small text-page/55">
                <span className="sr-only">Before: </span>
                {row.before}
              </p>
              <span aria-hidden className="text-card text-rose-bright md:text-center">
                →
              </span>
              <p className="text-card-sm font-semibold text-page">
                <span className="sr-only">With v3: </span>
                {row.after}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <p className="max-w-lead text-lead text-page/70">{next.body}</p>
      <div className="flex flex-col gap-4">
        <h3 className="text-card font-semibold text-page">{next.differently.title}</h3>
        <ul className="grid gap-5 md:grid-cols-3">
          {next.differently.items.map((item) => (
            <li key={item} className="border-t border-page/15 pt-6 text-small text-page/80">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

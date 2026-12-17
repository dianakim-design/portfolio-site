import type { Metadata } from "next";
import { PhoneFrame } from "@/components/phone-frame";
import { PhoneRow } from "@/components/phone-row";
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
import { DEMO_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Field Sales CRM case study",
  description: hero.lead,
};

const LIVE_ID = "live-app";

export default function FieldSalesCrmPage() {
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

/* 01 Hero [dark] */
function Hero() {
  return (
    <Section tone="dark" labelledBy="hero-title">
      <div className="py-4 md:py-10">
        <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
        <Headline id="hero-title" as="h1" size="hero" lines={hero.headline} />
        <Lead tone="dark">{hero.lead}</Lead>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={`#${LIVE_ID}`}
            className="inline-flex min-h-12 items-center rounded-pill bg-rose px-6 text-[15px] font-semibold text-ink transition-colors duration-200 ease-brand hover:bg-rose-soft"
          >
            Try the live app
          </a>
          <a
            href={hero.codeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center rounded-pill border-[1.5px] border-ink-medium px-6 text-[15px] font-semibold text-page transition-colors duration-200 ease-brand hover:border-page"
          >
            View code
          </a>
        </div>
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink-medium pt-8 md:grid-cols-4">
          {hero.meta.map((m) => (
            <div key={m.label}>
              <dt className="text-[12px] font-semibold tracking-[0.08em] text-ink-soft uppercase">{m.label}</dt>
              <dd className="mt-2 text-[15px] leading-snug text-page">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

/* 02 Problem */
function Problem() {
  return (
    <Section tone="cream" labelledBy="problem-title">
      <SectionHead id="problem-title" eyebrow={problem.eyebrow} headline={problem.headline} />
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-medium">
            {problem.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <figure className="self-start rounded-card bg-surface p-6 shadow-md ring-1 ring-line sm:p-8">
          <figcaption className="text-[13px] font-semibold tracking-[0.08em] text-ink-muted uppercase">
            {problem.card.title}
          </figcaption>
          <dl className="mt-5 divide-y divide-line">
            {problem.card.rows.map((row) => (
              <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-4">
                <dt className="text-sm text-ink-muted">{row.label}</dt>
                <dd className="text-[15px] text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 rounded-chip bg-rose-mist p-4">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-rose-deep uppercase">Missing</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {problem.card.missing.map((tag) => (
                <li
                  key={tag}
                  className="rounded-pill border border-dashed border-rose px-3 py-1 text-[13px] font-medium text-rose-deep"
                >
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

/* 03 Insight */
function Insight() {
  return (
    <Section tone="mist" labelledBy="insight-title">
      <SectionHead id="insight-title" eyebrow={insight.eyebrow} headline={insight.headline} lead={insight.lead} />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_2.2fr]">
        {/* Before */}
        <div className="self-start rounded-card bg-surface p-6 ring-1 ring-line">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-ink-muted uppercase">{insight.before.title}</p>
          <h3 className="mt-1 text-lg font-bold">{insight.before.subtitle}</h3>
          <ul className="mt-5 divide-y divide-line">
            {insight.before.stores.map((store) => (
              <li key={store.name} className="flex items-center justify-between gap-3 py-3.5">
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold text-ink">{store.name}</span>
                  <span className="block text-[13px] text-ink-muted">{store.kind}</span>
                </span>
                <span className="shrink-0 rounded-pill bg-card px-3 py-1 text-[13px] font-medium text-ink-medium">
                  {store.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* After: a table on desktop, one card per store on mobile */}
        <div className="rounded-card bg-surface p-6 ring-1 ring-line">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-rose-deep uppercase">{insight.after.title}</p>
          <h3 className="mt-1 text-lg font-bold">{insight.after.subtitle}</h3>
          <table className="mt-5 w-full border-collapse text-left">
            <thead className="hidden md:table-header-group">
              <tr>
                {insight.after.columns.map((c) => (
                  <th
                    key={c}
                    scope="col"
                    className="border-b border-line pb-3 text-[12px] font-semibold tracking-[0.08em] text-ink-muted uppercase md:pr-5"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {insight.after.rows.map((row, i) => (
                <tr key={row.why} className="block border-b border-line py-5 last:border-0 md:table-row md:py-0">
                  <td className="block align-top md:table-cell md:py-5 md:pr-5">
                    <span className="mb-1 block text-[12px] font-semibold tracking-[0.08em] text-ink-soft uppercase md:hidden">
                      {insight.after.columns[0]}
                    </span>
                    <span className="flex gap-3 text-[15px] font-semibold text-ink">
                      <span aria-hidden className="text-rose">
                        {i + 1}
                      </span>
                      {row.why}
                    </span>
                  </td>
                  <td className="mt-4 block align-top md:mt-0 md:table-cell md:py-5 md:pr-5">
                    <span className="mb-1 block text-[12px] font-semibold tracking-[0.08em] text-ink-soft uppercase md:hidden">
                      {insight.after.columns[1]}
                    </span>
                    <span className="text-[15px] text-ink">{row.action}</span>
                  </td>
                  <td className="mt-4 block align-top md:mt-0 md:table-cell md:py-5">
                    <span className="mb-1 block text-[12px] font-semibold tracking-[0.08em] text-ink-soft uppercase md:hidden">
                      {insight.after.columns[2]}
                    </span>
                    <dl className="space-y-2 text-[14px] leading-snug">
                      {row.focus.map((f) => (
                        <div key={f.label}>
                          <dt className={f.label === "With us" ? "font-semibold text-rose-deep" : "font-semibold text-ink-muted"}>
                            {f.label}
                          </dt>
                          <dd className="text-ink-medium">{f.text}</dd>
                        </div>
                      ))}
                    </dl>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Formula strip */}
      <ol className="mt-6 flex flex-col items-stretch gap-3 rounded-card bg-ink p-6 text-page md:flex-row md:items-center md:gap-5 md:px-8">
        {insight.formula.map((f, i) => (
          <li key={f.term} className="flex items-center gap-3 md:gap-5">
            {i > 0 && (
              <span aria-hidden className="text-xl font-bold text-rose">
                {i === 1 ? "→" : "+"}
              </span>
            )}
            <span>
              <span className="block text-[17px] font-bold">{f.term}</span>
              <span className="block text-[13px] text-ink-soft">{f.meaning}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-5 max-w-[720px] text-[15px] leading-relaxed text-ink-muted">{insight.note}</p>
    </Section>
  );
}

/* 04 Evolution */
function Evolution() {
  return (
    <Section tone="cream" labelledBy="evolution-title">
      <SectionHead id="evolution-title" eyebrow={evolution.eyebrow} headline={evolution.headline} />
      <ol className="mt-14 grid gap-5 md:grid-cols-3">
        {evolution.versions.map((v) => (
          <li key={v.tag} className="flex flex-col rounded-card bg-surface p-6 shadow-sm ring-1 ring-line md:p-7">
            <span className="w-fit rounded-pill bg-rose-soft px-3 py-1 text-[13px] font-bold text-rose-deep">{v.tag}</span>
            <h3 className="mt-4 text-xl font-bold">{v.title}</h3>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-medium">{v.body}</p>
            <p className="mt-5 border-t border-line pt-4 text-[15px] font-semibold text-ink">{v.takeaway}</p>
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
        className="swipe-row -mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
      >
        {v1.images.map((img) => (
          <li key={img.file} className="w-[72vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none">
            <div className="overflow-hidden rounded-[24px] shadow-md ring-1 ring-line">
              <Shot file={img.file} alt={img.alt} width={1072} height={1683} sizes="(min-width: 768px) 340px, 300px" />
            </div>
          </li>
        ))}
      </ul>
      <dl className="mt-12 grid gap-8 border-t border-dim pt-8 md:grid-cols-3">
        {v1.notes.map((n) => (
          <div key={n.label}>
            <dt className="text-[13px] font-semibold tracking-[0.08em] text-rose-deep uppercase">{n.label}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-ink-medium">{n.text}</dd>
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
      <SectionHead id="v2-title" eyebrow={v2.eyebrow} headline={v2.headline} />
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
        <div>
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-medium">
            {v2.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        {/* The exported diagram already carries its caption. */}
        <figure className="mx-auto w-full max-w-[420px]">
          <Shot file={v2.diagram.file} alt={v2.diagram.alt} width={760} height={800} sizes="420px" />
        </figure>
      </div>
      <PhoneRow screens={v2.screens} version="v2" width={773} height={1677} />
      <p className="mt-6 text-sm text-ink-muted">{v2.caption}</p>
    </Section>
  );
}

/* 07 Outcome [dark] */
function Outcome() {
  return (
    <Section tone="dark" labelledBy="outcome-title">
      <SectionHead id="outcome-title" tone="dark" eyebrow={outcome.eyebrow} headline={outcome.headline} lead={outcome.lead} />
      <dl className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
        {outcome.metrics.map((m) => (
          <div key={m.label} className="border-t border-ink-medium pt-6">
            <dt className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.08em] text-ink-soft uppercase">
              {m.label}
              {"tag" in m && m.tag && (
                <span className="rounded-pill bg-rose px-2 py-0.5 text-[11px] tracking-normal text-ink normal-case">
                  {m.tag}
                </span>
              )}
            </dt>
            <dd>
              <span className="mt-3 block text-[40px] leading-none font-bold tracking-[-0.02em] text-page md:text-[48px]">
                {m.value}
              </span>
              <span className="mt-4 block text-[15px] leading-relaxed text-dim">{m.text}</span>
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
      <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {findings.items.map((item, i) => (
          <li key={item.title} className="flex flex-col rounded-card bg-surface p-6 ring-1 ring-line">
            <span aria-hidden className="text-[13px] font-bold text-rose">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-[17px] font-bold">{item.title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-medium">{item.problem}</p>
            <p className="mt-4 flex gap-2 border-t border-line pt-4 text-[15px] font-medium text-ink">
              <span aria-hidden className="text-rose">
                →
              </span>
              <span>
                <span className="sr-only">Fix: </span>
                {item.fix}
              </span>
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
      <ol className="mt-14 divide-y divide-line border-y border-line">
        {decisions.items.map((d, i) => (
          <li key={d.title} className="grid gap-3 py-7 md:grid-cols-[64px_1fr_1.6fr] md:gap-8">
            <span aria-hidden className="text-[15px] font-bold text-rose">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-xl font-bold">{d.title}</h3>
            <p className="text-[16px] leading-relaxed text-ink-medium">{d.text}</p>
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
    <ol className="space-y-4">
      {liveApp.tasks.map((task, i) => (
        <li key={task} className="flex gap-4 rounded-card bg-surface p-5 ring-1 ring-line">
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-rose-soft text-sm font-bold text-rose-deep"
          >
            {i + 1}
          </span>
          <span className="pt-1 text-[16px] leading-relaxed text-ink">{task}</span>
        </li>
      ))}
    </ol>
  );

  const openButton = DEMO_URL ? (
    <a
      href={DEMO_URL}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-14 w-full items-center justify-center rounded-pill bg-ink px-6 text-base font-semibold text-page shadow-md transition-colors duration-200 ease-brand hover:bg-ink-medium sm:w-auto"
    >
      Open the live app
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <button
      type="button"
      disabled
      className="inline-flex min-h-14 w-full cursor-not-allowed items-center justify-center rounded-pill bg-card px-6 text-base font-semibold text-ink-muted sm:w-auto"
    >
      Demo link coming soon
    </button>
  );

  return (
    <section id={LIVE_ID} aria-labelledby="live-title" className="bg-page py-20 md:py-28">
      <div className="mx-auto max-w-[1120px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          {/* Desktop: the app itself in a phone frame */}
          {DEMO_URL && (
            <div className="hidden lg:order-1 lg:block">
              <PhoneFrame src={DEMO_URL} title="Field Sales CRM live demo" />
            </div>
          )}
          <div className="lg:order-2">
            <SectionHead id="live-title" eyebrow={liveApp.eyebrow} headline={liveApp.headline} lead={liveApp.lead} size="compact" />
            {/* Mobile, or no demo link yet: one big button */}
            <div className={`mt-8 ${DEMO_URL ? "lg:hidden" : ""}`}>{openButton}</div>
            <div className="mt-10">
              <h3 className="mb-4 text-[13px] font-semibold tracking-[0.08em] text-ink-muted uppercase">Suggested tasks</h3>
              {tasks}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-ink-muted">{liveApp.smallPrint}</p>
            {DEMO_URL && (
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 hidden text-sm font-semibold text-rose-deep underline-offset-4 hover:underline lg:inline-block"
              >
                Open in a new tab<span className="sr-only"> (live app)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 11 Data */
function DataSection() {
  return (
    <Section tone="mist" labelledBy="data-title">
      <SectionHead id="data-title" eyebrow={data.eyebrow} headline={data.headline} lead={data.lead} />
      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-14">
        {/* The diagram's labels get too small on a phone, so phones get the same entities as text. */}
        <figure className="hidden md:block">
          <Shot file={data.diagram.file} alt={data.diagram.alt} width={928} height={664} sizes="(min-width: 1024px) 500px, 90vw" />
        </figure>
        <ul className="grid gap-3 md:hidden" aria-label="Entities">
          {data.entities.map((e, i) => (
            <li
              key={e.name}
              className={i === 0 ? "rounded-card bg-ink p-5 text-page" : "ml-6 rounded-card bg-surface p-5 ring-1 ring-line"}
            >
              <p className="text-[17px] font-bold">{e.name}</p>
              <p className={i === 0 ? "mt-1 text-[14px] text-rose" : "mt-1 text-[14px] text-ink-muted"}>{e.fields}</p>
            </li>
          ))}
        </ul>
        <div className="overflow-hidden rounded-card bg-surface ring-1 ring-line">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-card">
                {data.table.columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 text-[12px] font-semibold tracking-[0.08em] text-ink-muted uppercase sm:px-5">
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
                  <td className="px-4 py-3.5 align-top font-medium text-ink sm:px-5">{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}

/* 12 Next [dark] */
function Next() {
  return (
    <Section tone="dark" labelledBy="next-title">
      <SectionHead id="next-title" tone="dark" eyebrow={next.eyebrow} headline={next.headline} />
      <div className="mt-14 rounded-card border border-ink-medium">
        <div className="hidden grid-cols-[1fr_40px_1fr] border-b border-ink-medium px-6 py-4 text-[12px] font-semibold tracking-[0.08em] text-ink-soft uppercase md:grid">
          <span>Before</span>
          <span />
          <span className="text-rose">With v3</span>
        </div>
        <ul className="divide-y divide-ink-medium">
          {next.beforeAfter.map((row) => (
            <li key={row.before} className="grid gap-3 px-6 py-5 md:grid-cols-[1fr_40px_1fr] md:items-center md:gap-0">
              <p className="text-[15px] leading-relaxed text-ink-soft">
                <span className="sr-only">Before: </span>
                {row.before}
              </p>
              <span aria-hidden className="text-lg font-bold text-rose md:text-center">
                →
              </span>
              <p className="text-[15px] leading-relaxed text-page">
                <span className="sr-only">With v3: </span>
                {row.after}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-12 max-w-[720px] text-lg leading-relaxed text-dim">{next.body}</p>
      <div className="mt-12 border-t border-ink-medium pt-8">
        <h3 className="text-xl font-bold text-page">{next.differently.title}</h3>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {next.differently.items.map((item) => (
            <li key={item} className="text-[15px] leading-relaxed text-dim">
              <span aria-hidden className="mb-3 block size-1.5 rounded-full bg-rose" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

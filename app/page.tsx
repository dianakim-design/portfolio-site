import type { Metadata } from "next";
import { Arrow, WithArrows } from "@/components/arrow";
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

/* 01 Hero [dark] (docs/reference/01 Hero.png): text | 64 | 456 screens, centered to each other. */
function Hero() {
  return (
    <Section tone="dark" labelledBy="hero-title">
      <div className="grid gap-gap-lg lg:grid-cols-[minmax(0,1fr)_minmax(0,456px)] lg:items-center lg:gap-12 xl:gap-11">
        <div className="flex flex-col gap-gap">
          <header className="flex flex-col gap-5">
            <Headline id="hero-title" as="h1" variant="hero" tone="dark" lines={hero.headline} />
            <Lead hero>{hero.lead}</Lead>
            <p className="max-w-[600px] text-lead text-page xl:leading-[34px]">{hero.outcome}</p>
          </header>
          <div className="flex flex-wrap gap-3">
            <a href={`#${LIVE_ID}`} className={buttonClasses("primary", "dark")}>
              Try the live app
            </a>
            <a href={hero.codeUrl} target="_blank" rel="noreferrer" className={buttonClasses("secondary", "dark")}>
              View code<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <dl className="flex flex-wrap gap-x-10 gap-y-5">
            {hero.meta.map((m) => (
              <div key={m.label} className="flex flex-col gap-1.5">
                <dt className="text-label tracking-label text-ink-soft uppercase">{m.label}</dt>
                <dd className="text-meta-value font-medium text-white">{m.value}</dd>
              </div>
            ))}
          </dl>
          {DEMO_URL && (
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noreferrer"
              className="w-fit text-card-sm text-rose-bright underline underline-offset-4 hover:text-page"
            >
              Try the live demo <Arrow /> {new URL(DEMO_URL).host}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        <Shot
          file={hero.image.file}
          alt={hero.image.alt}
          sizes="(min-width: 1024px) 456px, (min-width: 520px) 456px, 90vw"
          className="mx-auto max-w-[456px]"
          priority
        />
      </div>
    </Section>
  );
}

/* Small uppercase card label (meta label style). */
const LABEL = "text-label font-medium tracking-label uppercase";

/* 02 Problem: text 616 | gap 64 | exported card 440 with its label above, centered to each other. */
function Problem() {
  return (
    <Section tone="cream" labelledBy="problem-title">
      <div className="grid gap-gap lg:grid-cols-[minmax(0,616px)_440px] lg:items-center lg:justify-between lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>{problem.eyebrow}</Eyebrow>
          <Headline id="problem-title" lines={problem.headline} />
          {problem.body.map((p, i) => (
            <p key={p} className="text-body text-ink-muted">
              {p}
              {i === problem.body.length - 1 && (
                <strong className="font-semibold text-rose-deep"> {problem.closing}</strong>
              )}
            </p>
          ))}
        </div>
        <figure className="mx-auto flex w-full max-w-[440px] flex-col gap-3">
          <figcaption className="text-card-sm tracking-label text-ink-muted uppercase">{problem.card.title}</figcaption>
          <Shot file={problem.card.file} alt={problem.card.alt} sizes="(min-width: 480px) 440px, 92vw" />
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
      <SectionHead id="insight-title" eyebrow={insight.eyebrow} headline={insight.headline} lead={insight.lead} leadWidth={860} />

      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[280px_68px_minmax(0,1fr)] lg:grid-rows-[auto_repeat(3,auto)] lg:gap-0">
        {/* Before: tan panel, no border */}
        <div className="overflow-hidden rounded-panel bg-card lg:row-span-4 lg:grid lg:grid-rows-subgrid">
          <div className="p-5 pb-4">
            <p className="text-label font-medium tracking-label text-ink-soft uppercase">{insight.before.title}</p>
            <h3 className="mt-1 text-card-md font-semibold text-ink">{insight.before.subtitle}</h3>
          </div>
          {insight.before.stores.map((store) => (
            <div key={store.name} className="border-t border-line px-5 pt-4 pb-5">
              <p className="text-small font-semibold text-ink">{store.name}</p>
              <p className="text-caption text-ink-muted">{store.kind}</p>
              <span className="mt-2.5 inline-block rounded-md border border-line bg-surface px-2.5 py-1 text-caption text-ink-medium">
                {store.label}
              </span>
            </div>
          ))}
        </div>

        <Arrow className="self-center justify-self-center text-title-md text-ink max-lg:hidden lg:row-span-4" />

        {/* After: white card with a tan column header */}
        <div className="overflow-hidden rounded-panel border border-line bg-surface lg:row-span-4 lg:grid lg:grid-rows-subgrid">
          <div>
            <div className="p-5 pb-4">
              <p className="text-label font-semibold tracking-label text-ink uppercase">{insight.after.title}</p>
              <h3 className="mt-1 text-card-md font-semibold text-ink">{insight.after.subtitle}</h3>
            </div>
            <div className="hidden grid-cols-[minmax(0,172fr)_minmax(0,152fr)_minmax(0,378fr)] gap-4 border-y border-line bg-card px-5 py-2 md:grid">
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
              <p className="text-footnote text-ink-muted">
                <span className="mb-1 block text-label font-medium tracking-label text-ink-soft uppercase md:hidden">
                  {insight.after.columns[0]}
                </span>
                {row.why}
              </p>
              <p className="text-footnote font-medium text-ink">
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
                      <dt className={`text-label font-semibold uppercase ${us ? "text-rose-deep" : "text-ink-muted"}`}>{f.label}</dt>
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
        <ol className="flex flex-col gap-2 md:grid md:grid-cols-[minmax(0,1fr)_42px_minmax(0,1fr)_38px_minmax(0,1fr)] md:items-center md:gap-0">
          {insight.formula.map((f, i) => (
            <li key={f.term} className="flex flex-col gap-2 md:contents">
              {i > 0 && (
                <span aria-hidden className="text-center text-card-md text-ink-soft">
                  {i === 1 ? <Arrow className="rotate-90 md:rotate-0" /> : "+"}
                </span>
              )}
              <span
                className={`block flex-1 rounded-chip px-4.5 py-3.5 ${
                  i === 0 ? "bg-ink text-page" : "border border-line bg-surface text-ink"
                }`}
              >
                <span className="block text-card-sm font-semibold">{f.term}</span>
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
   with a rule running to the column edge, then title and body. */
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
            <h3 className="mt-3 text-title-md font-semibold text-ink">{v.title}</h3>
            <p className="mt-2.5 text-card-sm text-ink-muted">{v.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* 05 v1 (docs/reference/05 v1.png): one 340 screen with its caption | 64 | lesson card, centered. */
function V1() {
  return (
    <Section tone="mist" labelledBy="v1-title">
      <SectionHead id="v1-title" eyebrow={v1.eyebrow} headline={v1.headline} lead={v1.lead} leadWidth={800} />
      <div className="grid gap-gap md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:items-center lg:gap-16">
        <figure className="mx-auto w-full max-w-[340px]">
          <Shot file={v1.screen.file} alt={v1.screen.alt} sizes="340px" />
          <figcaption>
            <h3 className="mt-4 text-screen-title font-semibold text-ink">{v1.screen.title}</h3>
            <p className="mt-3 text-small text-ink-muted">{v1.screen.text}</p>
          </figcaption>
        </figure>
        <div className="rounded-panel bg-page p-6 lg:p-8">
          <h3 className="text-title-md font-semibold text-rose-deep">{v1.lesson.title}</h3>
          <p className="mt-3 text-body text-ink-muted lg:leading-[29px]">{v1.lesson.text}</p>
        </div>
      </div>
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
            <p key={p} className="max-w-[660px] text-body text-ink-muted">
              {p}
            </p>
          ))}
        </div>
        {/* The exported diagram already carries its card and caption. */}
        <figure className="mx-auto w-full max-w-[380px]">
          <Shot file={v2.diagram.file} alt={v2.diagram.alt} sizes="380px" />
        </figure>
      </div>
      <div className="flex flex-col gap-6">
        <PhoneRow screens={v2.screens} version="v2" />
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
      <dl className="grid gap-10 md:grid-cols-2 md:gap-x-8 xl:grid-cols-4">
        {outcome.metrics.map((m) => (
          <div key={m.value} className="border-t border-page/20 pt-7">
            <dt className="flex items-center gap-2.5 text-label tracking-eyebrow text-ink-soft uppercase">
              {m.label}
              {"tag" in m && m.tag && (
                <span className="rounded-pill border border-rose-bright px-2.5 py-0.5 text-label tracking-normal text-rose-bright normal-case">
                  {m.tag}
                </span>
              )}
            </dt>
            <dd>
              <span className="mt-3.5 block text-metric font-semibold tracking-metric text-page">{m.value}</span>
              <span className="mt-3.5 block text-card-sm leading-[25px] text-page/70">{m.text}</span>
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
          <li key={item.title} className="flex flex-col rounded-panel bg-page px-[22px] py-6">
            <span aria-hidden className="text-caption text-rose-deep">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-title-sm font-semibold text-ink">{item.title}</h3>
            <p className="mt-2.5 text-small text-ink-muted">{item.problem}</p>
            <p className="mt-2.5 rounded-field bg-card px-3 py-2.5 text-footnote font-medium text-ink">
              <Arrow />{" "}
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
          <li key={d.title} className="grid gap-3 border-t border-line py-7 md:grid-cols-[88px_minmax(0,420px)_minmax(0,1fr)] md:gap-0">
            <span aria-hidden className="text-card-sm text-ink">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-title-lg font-semibold text-ink md:pr-8">{d.title}</h3>
            <p className="text-card-md text-ink-muted">
              <WithArrows text={d.text} />
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* 10 v3 Screens (docs/reference/10 v3 Screens.png): two large phones with text beside them, then three smaller. */
function V3() {
  return (
    <Section tone="mist" labelledBy="v3-title">
      <SectionHead id="v3-title" eyebrow={v3.eyebrow} headline={v3.headline} />
      <ul aria-label="v3 main screens" className="grid gap-gap md:grid-cols-2">
        {v3.featured.map((screen) => (
          <li
            key={screen.file}
            className="mx-auto grid w-full max-w-[320px] gap-5 lg:max-w-none lg:grid-cols-[minmax(0,350px)_minmax(160px,1fr)] lg:items-center lg:gap-6"
          >
            <Shot file={screen.file} alt={`v3 ${screen.title} screen`} sizes="350px" />
            <ScreenText {...screen} />
          </li>
        ))}
      </ul>
      <ul aria-label="More v3 screens" className="grid gap-gap md:grid-cols-3 lg:grid-cols-[repeat(3,minmax(0,300px))] lg:justify-between">
        {v3.more.map((screen) => (
          <li key={screen.file} className="mx-auto flex w-full max-w-[320px] flex-col gap-4 md:max-w-none">
            <Shot
              file={screen.file}
              alt={`v3 ${screen.title} screen`}
              sizes="240px"
              className="mx-auto max-w-[240px] md:mx-0"
            />
            <ScreenText {...screen} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ScreenText({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="text-screen-title font-semibold text-ink">{title}</h3>
      <p className="mt-3 text-small text-ink-muted">{text}</p>
    </div>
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

/* 11 Date aggregation (docs/reference/11 Date aggregation.png) */
function DataSection() {
  const pill = "inline-flex h-6 w-fit shrink-0 items-center rounded-pill px-2.5 text-label font-medium tracking-label uppercase";
  const row = "flex flex-col gap-2 md:flex-row md:items-center md:gap-3";
  return (
    <Section tone="mist" gap="md" labelledBy="data-title">
      <SectionHead id="data-title" eyebrow={data.eyebrow} headline={data.headline} lead={data.lead} leadWidth={820} />
      <div className="flex flex-col gap-4">
        <div className={row}>
          <h3 className={`${pill} bg-ink text-page`}>{data.field.label}</h3>
          <p className="text-small text-ink-muted">{data.field.text}</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {data.field.cards.map((card) => (
            <li key={card.title} className="rounded-panel bg-surface p-6 lg:min-h-[170px]">
              <h4 className="text-body leading-6 font-semibold text-ink">{card.title}</h4>
              <p className="mt-2.5 text-small text-ink-muted">{card.text}</p>
            </li>
          ))}
        </ul>
        <p className="text-small font-medium text-ink">
          <Arrow />{" "}
          {data.field.result}
        </p>
      </div>
      <div className={row}>
        <h3 className={`${pill} border border-rose text-rose-deep`}>{data.demo.label}</h3>
        <p className="text-small text-ink-muted">{data.demo.text}</p>
      </div>
      {/* On a phone the dashboard keeps a readable size and scrolls inside its own box. */}
      <div
        role="region"
        aria-label="Objection insights dashboard"
        tabIndex={0}
        className="-mx-section-x overflow-x-auto px-section-x md:mx-0 md:px-0"
      >
        <Shot
          file={data.demo.file}
          alt={data.demo.alt}
          sizes="(min-width: 1280px) 1120px, (min-width: 768px) 92vw, 720px"
          className="min-w-[720px] rounded-panel md:min-w-0"
        />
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
      <div className="rounded-panel border border-page/10 bg-page/[0.06] px-6 py-1 md:px-8">
        <div className="hidden grid-cols-[minmax(0,440px)_80px_minmax(0,1fr)] border-b border-page/10 py-5 text-caption md:grid">
          <span className="text-page/70">Before</span>
          <span />
          <span className="text-rose-bright">With v3</span>
        </div>
        <ul className="divide-y divide-page/10">
          {next.beforeAfter.map((row) => (
            <li key={row.before} className="grid gap-2 py-[22px] md:grid-cols-[minmax(0,440px)_80px_minmax(0,1fr)] md:gap-0">
              <p className="text-card-sm text-page/55">
                <span className="sr-only">Before: </span>
                {row.before}
              </p>
              <Arrow className="self-center text-title-md text-rose-bright md:justify-self-center" />
              <p className="text-card-md leading-[25px] font-semibold text-page">
                <span className="sr-only">With v3: </span>
                {row.after}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex max-w-[820px] flex-col gap-3">
        <h3 className="text-title-md font-semibold text-page">{next.test.title}</h3>
        <p className="text-card-md leading-[25px] font-semibold text-page/70">{next.test.body}</p>
        <div className="rounded-card border border-page/10 bg-page/[0.04] px-6 py-2">
          {/* A real table; on a phone each row stacks into its own block. */}
          <table className="block w-full text-left text-small md:table md:table-fixed">
            <colgroup>
              <col className="md:w-[46%]" />
              <col className="md:w-[28%]" />
              <col />
            </colgroup>
            <thead className="sr-only md:not-sr-only md:table-header-group">
              <tr className="border-b border-page/10">
                {next.test.columns.map((c) => (
                  <th key={c} scope="col" className="py-4 text-caption font-semibold text-page/55">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="block divide-y divide-page/10 md:table-row-group">
              {next.test.rows.map(([metric, compare, result]) => (
                <tr key={metric} className="flex flex-col gap-1 py-4 md:table-row">
                  <th scope="row" className="font-semibold text-page md:py-3.5">
                    {metric}
                  </th>
                  <td className="font-semibold text-page/85 md:py-3.5">{compare}</td>
                  <td className="font-semibold text-page/55 md:py-3.5">{result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-title-md font-semibold text-page">{next.differently.title}</h3>
        <ul className="grid gap-5 md:grid-cols-3">
          {next.differently.items.map((item) => (
            <li key={item} className="border-t border-page/15 pt-4 text-card-md leading-[25px] font-semibold text-page/70">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

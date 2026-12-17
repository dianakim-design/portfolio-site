import Link from "next/link";
import { buttonClasses } from "@/components/button";
import { Eyebrow, Headline } from "@/components/section";
import { Shot } from "@/components/shot";
import { CASE_STUDIES, SITE } from "@/lib/site";

export default function Home() {
  return (
    <div className="px-section-x py-section-y">
      <div className="mx-auto flex max-w-content flex-col gap-gap-lg">
        <header className="flex flex-col gap-head">
          <h1 className="text-hero font-semibold tracking-hero text-ink">{SITE.name}</h1>
          <p className="max-w-lead text-lead text-ink-muted">{SITE.tagline}</p>
        </header>

        <h2 className="sr-only">Work</h2>
        {/* One card per case study; more can be added to CASE_STUDIES later. */}
        <ul className="grid gap-6">
          {CASE_STUDIES.map((study) => (
            <li key={study.slug}>
              <Link
                href={`/work/${study.slug}`}
                className="group grid overflow-hidden rounded-[28px] bg-ink-bg text-page shadow-lg transition-transform duration-300 ease-brand hover:-translate-y-1 md:grid-cols-[1.2fr_1fr]"
              >
                <div className="flex flex-col justify-center gap-gap p-7 sm:p-10 lg:p-14">
                  <div className="flex flex-col gap-head">
                    <Eyebrow tone="dark">{study.eyebrow}</Eyebrow>
                    <Headline lines={study.title} tone="dark" />
                    <p className="max-w-[480px] text-lead text-page/70">{study.summary}</p>
                  </div>
                  <span className={buttonClasses("primary", "dark", "w-fit")}>Read the case study</span>
                </div>
                <div className="flex items-end justify-center bg-rose-mist px-8 pt-10">
                  <Shot
                    file={study.image}
                    alt={study.imageAlt}
                    width={773}
                    height={1671}
                    sizes="(min-width: 768px) 300px, 260px"
                    className="max-w-[260px] translate-y-6 rounded-t-[28px] shadow-lg md:max-w-[300px]"
                    priority
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Eyebrow, Headline } from "@/components/section";
import { Shot } from "@/components/shot";
import { CASE_STUDIES, SITE } from "@/lib/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pt-16 pb-24 md:px-10 md:pt-24">
      <h1 className="text-[44px] leading-[1.02] font-bold tracking-[-0.025em] sm:text-[64px]">{SITE.name}</h1>
      <p className="mt-4 max-w-[560px] text-xl leading-relaxed text-ink-medium md:text-2xl">{SITE.tagline}</p>

      <h2 className="sr-only">Work</h2>
      {/* One card per case study; more can be added to CASE_STUDIES later. */}
      <ul className="mt-14 grid gap-6 md:mt-20">
        {CASE_STUDIES.map((study) => (
          <li key={study.slug}>
            <Link
              href={`/work/${study.slug}`}
              className="group grid overflow-hidden rounded-[28px] bg-ink text-page shadow-lg transition-transform duration-300 ease-brand hover:-translate-y-1 md:grid-cols-[1.2fr_1fr]"
            >
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <Eyebrow tone="dark">{study.eyebrow}</Eyebrow>
                <Headline lines={study.title} />
                <p className="mt-5 max-w-[480px] text-base leading-relaxed text-dim md:text-lg">{study.summary}</p>
                <span className="mt-8 inline-flex min-h-11 w-fit items-center rounded-pill border-[1.5px] border-rose px-5 text-[15px] font-semibold text-page transition-colors duration-200 group-hover:bg-rose">
                  Read the case study
                </span>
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
  );
}

import { FICTIONAL_NOTE } from "@/lib/case-study";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-page">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-5 py-10 text-sm text-ink-muted md:flex-row md:items-center md:justify-between md:px-10">
        <p>{FICTIONAL_NOTE}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={SITE.github} className="font-medium text-ink hover:text-rose-deep" rel="noreferrer" target="_blank">
              GitHub
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`} className="font-medium text-ink hover:text-rose-deep">
              {SITE.email}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

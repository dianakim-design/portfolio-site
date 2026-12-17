import { EmailLink } from "@/components/email-link";
import { FICTIONAL_NOTE } from "@/lib/case-study";
import { SITE } from "@/lib/site";

const LINK = "cursor-pointer text-small font-medium text-page transition-colors hover:text-rose-bright";

export function SiteFooter() {
  return (
    <footer className="border-t border-page/10 bg-ink-bg px-section-x">
      <div className="mx-auto flex max-w-content flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <p className="text-label text-page/45">{FICTIONAL_NOTE}</p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <EmailLink className={LINK} />
          </li>
          <li>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer" className={LINK}>
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

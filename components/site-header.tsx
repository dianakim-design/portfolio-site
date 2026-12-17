import Link from "next/link";
import { buttonClasses } from "@/components/button";
import { EmailLink } from "@/components/email-link";
import { SITE } from "@/lib/site";

/** Sticky header: name home on the left, Email and LinkedIn on the right. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/90 px-section-x backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-3">
        <Link href="/" className="shrink-0 rounded-chip text-small font-semibold whitespace-nowrap text-ink">
          {SITE.name}
        </Link>
        <nav aria-label="Contact" className="flex items-center gap-2">
          <EmailLink className={buttonClasses("secondary", "light", "cursor-pointer", "sm")} />
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" className={buttonClasses("primary", "light", "", "sm")}>
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

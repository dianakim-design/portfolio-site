import Link from "next/link";
import { SITE } from "@/lib/site";

export const LIVE_APP_HREF = "/work/field-sales-crm#live-app";

/** Small sticky header: name home, and a jump to the live app. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-5 md:px-10">
        <Link href="/" className="rounded-chip text-[15px] font-bold tracking-[-0.01em] text-ink">
          {SITE.name}
        </Link>
        <Link
          href={LIVE_APP_HREF}
          className="inline-flex min-h-10 items-center rounded-pill bg-ink px-4 text-sm font-semibold text-page transition-colors duration-200 ease-brand hover:bg-ink-medium"
        >
          Try the app
        </Link>
      </div>
    </header>
  );
}

"use client";

// The address is put together only when someone clicks, so it never appears in the HTML
// or as one string in the JS, and simple scrapers can't pick it up. The parts are stored
// in reverse so the minifier can't fold them back into the full address at build time.
const PARTS = ["moc.liamg", "mik41anaid"];
const SUBJECT = "Hello from your portfolio";

function address() {
  const [domain, user] = PARTS.map((p) => p.split("").reverse().join(""));
  return `${user}@${domain}`;
}

export function EmailLink({ className, children = "Email" }: { className?: string; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        window.location.href = `mailto:${address()}?subject=${encodeURIComponent(SUBJECT)}`;
      }}
    >
      {children}
    </button>
  );
}

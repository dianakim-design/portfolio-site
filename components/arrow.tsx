/** DM Sans's web font has no "→", so it is drawn here in the same shape, sized to the text around it. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline size-[0.95em] align-[-0.12em] ${className}`}
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

/** Copy that contains "→", with each one drawn; screen readers hear "then". */
export function WithArrows({ text }: { text: string }) {
  return text.split("→").map((part, i) => (
    <span key={i}>
      {i > 0 && (
        <>
          <Arrow />
          <span className="sr-only">then</span>
        </>
      )}
      {part}
    </span>
  ));
}

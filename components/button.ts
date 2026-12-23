// Buttons from TYPE_SPEC: pill, height 48, padding 0 24, text 15/500.
// Dark sections: primary cream fill, ink text, 1.5px coral stroke; secondary transparent, 1px cream 20% stroke.
// Light sections: primary ink fill, cream text, 1.5px coral stroke; secondary transparent, 1px ink 15% stroke.

const BASE =
  "inline-flex items-center justify-center rounded-pill text-small font-medium whitespace-nowrap transition-colors duration-200 ease-brand";

// md: hero and section buttons (48). sm: header buttons (40); they fit next to the name down to 360px.
const SIZES = { md: "h-12 px-6", sm: "h-10 px-5" } as const;

export function buttonClasses(
  kind: "primary" | "secondary",
  on: "light" | "dark",
  extra = "",
  size: keyof typeof SIZES = "md",
) {
  const look =
    kind === "primary"
      ? on === "dark"
        ? "border-[1.5px] border-rose bg-page text-ink-bg hover:bg-ink-bg hover:text-page"
        : "border-[1.5px] border-rose bg-ink-bg text-page hover:bg-ink"
      : on === "dark"
        ? "border border-page/20 text-page hover:border-page/50"
        : "border border-ink/15 text-ink hover:bg-card";
  return `${BASE} ${SIZES[size]} ${look} ${extra}`;
}

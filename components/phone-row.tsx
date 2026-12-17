import { Shot } from "./shot";

export type Screen = { file: string; title: string; text: string };

/**
 * Phone screenshots. On desktop they share one row; on mobile they become a horizontal
 * swipe row with snap, so each phone stays readable instead of shrinking.
 */
export function PhoneRow({
  screens,
  version,
  width = 773,
  height = 1671,
}: {
  screens: readonly Screen[];
  version: string;
  width?: number;
  height?: number;
}) {
  return (
    <ul
      className="swipe-row -mx-section-x flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-section-x pb-4 md:mx-0 md:grid md:grid-cols-4 md:gap-[30px] md:overflow-visible md:px-0 md:pb-0"
      aria-label={`${version} screens`}
    >
      {screens.map((screen) => (
        <li key={screen.file} className="w-[68vw] max-w-[260px] shrink-0 snap-start md:w-auto md:max-w-none">
          <div className="overflow-hidden rounded-[24px]">
            <Shot
              file={screen.file}
              alt={`${version} ${screen.title} screen`}
              width={width}
              height={height}
              sizes="(min-width: 1120px) 250px, (min-width: 768px) 22vw, 260px"
            />
          </div>
          <h3 className="mt-5 text-screen-title font-semibold text-ink">{screen.title}</h3>
          <p className="mt-1.5 text-small text-ink-muted">{screen.text}</p>
        </li>
      ))}
    </ul>
  );
}

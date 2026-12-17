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
      className="swipe-row -mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0"
      aria-label={`${version} screens`}
    >
      {screens.map((screen) => (
        <li key={screen.file} className="w-[68vw] max-w-[260px] shrink-0 snap-start md:w-auto md:max-w-none">
          <div className="overflow-hidden rounded-[28px] bg-surface shadow-md ring-1 ring-line">
            <Shot
              file={screen.file}
              alt={`${version} ${screen.title} screen`}
              width={width}
              height={height}
              sizes="(min-width: 1120px) 250px, (min-width: 768px) 22vw, 260px"
            />
          </div>
          <h3 className="mt-5 text-[17px] font-bold text-ink">{screen.title}</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-ink-medium">{screen.text}</p>
        </li>
      ))}
    </ul>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const SCREEN_W = 390;
const SCREEN_H = 844;
const BEZEL = 12;
const FRAME_W = SCREEN_W + BEZEL * 2;
const FRAME_H = SCREEN_H + BEZEL * 2;
/** Room kept above and below the frame: sticky header plus breathing space. */
const VERTICAL_ROOM = 136;

/**
 * The live app in a phone frame. The app always renders at a true 390x844, and the frame
 * scales down as a whole to fit the column and the window height.
 */
export function PhoneFrame({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => {
      const byWidth = el.clientWidth / FRAME_W;
      const byHeight = (window.innerHeight - VERTICAL_ROOM) / FRAME_H;
      setScale(Math.max(0.55, Math.min(1, byWidth, byHeight)));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <div ref={box} className="w-full">
      <div className="mx-auto" style={{ width: FRAME_W * scale, height: FRAME_H * scale }}>
        <div
          className="origin-top-left rounded-[56px] bg-ink-bg shadow-lg"
          style={{ width: FRAME_W, height: FRAME_H, padding: BEZEL, transform: `scale(${scale})` }}
        >
          <iframe
            src={src}
            title={title}
            width={SCREEN_W}
            height={SCREEN_H}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="block rounded-[44px] bg-page"
          />
        </div>
      </div>
    </div>
  );
}

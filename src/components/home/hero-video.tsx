"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import poster from "../../../public/media/hero-poster.jpg";

const sources = { wide: "/media/hero-wide.mp4", tall: "/media/hero-tall.mp4" };

/** Muted background film. The still image loads first, and visitors who
    prefer less motion or data keep it unless they press play. */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  const play = useCallback(() => {
    const element = video.current;
    if (!element) return;
    if (!element.src) {
      const tall = window.matchMedia("(max-aspect-ratio: 3/4)").matches;
      element.src = tall ? sources.tall : sources.wide;
    }
    // Browsers may refuse autoplay, for example in low-power mode.
    element.play().catch(() => {});
  }, []);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && !connection?.saveData) play();
  }, [play]);

  return (
    <>
      <Image
        src={poster}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="(max-aspect-ratio: 3/4) 180vh, 100vw"
        className="object-cover"
      />
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setPlaying(true);
          setStarted(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 size-full object-cover ${started ? "opacity-100" : "opacity-0"}`}
      />
      {/* Keeps the headline and navigation readable over any footage. */}
      <div className="absolute inset-0 bg-linear-to-b from-ink-deep/75 via-ink-deep/15 via-40% to-ink-deep/90" />
      <div className="shell absolute inset-x-0 bottom-12 z-10 flex justify-end pointer-events-none md:bottom-16">
        <button
          type="button"
          onClick={() => (playing ? video.current?.pause() : play())}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="pointer-events-auto grid size-11 place-items-center rounded-full border border-paper/50 transition-colors hover:bg-paper hover:text-ink"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5" fill="currentColor">
            {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 2l9 6-9 6z" />}
          </svg>
        </button>
      </div>
    </>
  );
}

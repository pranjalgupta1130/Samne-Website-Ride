"use client";

import { useEffect, useRef, useState } from "react";

const SPOTIFY_EMBED_SRC =
  "https://open.spotify.com/embed/track/3Ph4PNd4fOYHnCU40PcMgN?utm_source=generator&theme=0";
const SPOTIFY_EMBED_HEIGHT = 152;

export function SpotifyThemeCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label="Samne theme song on Spotify"
      className="mt-6 w-full"
    >
      <h2 className="mb-3.5 text-left font-display text-[19px] leading-[1.2] font-semibold tracking-tight min-[390px]:text-[21px] sm:text-[22px]">
        <span className="block text-white">
          While you wait in traffic, tune in to
        </span>
        <span className="block text-[#FCD144]">
          Samne&apos;s theme song ♪
        </span>
      </h2>

      <div
        ref={containerRef}
        style={{ height: SPOTIFY_EMBED_HEIGHT }}
        className="relative overflow-hidden rounded-xl border border-[#2A2A30] bg-[#151518]"
      >
        {!isLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center gap-3.5 p-4"
          >
            <div className="h-[116px] w-[116px] shrink-0 animate-pulse rounded-lg bg-[#222228]" />
            <div className="flex-1 space-y-2.5">
              <div className="h-3.5 w-3/4 animate-pulse rounded bg-[#222228]" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-[#1D1D22]" />
              <div className="mt-4 h-7 w-24 animate-pulse rounded-full bg-[#222228]" />
            </div>
          </div>
        )}

        {shouldLoad && (
          <iframe
            title="Samne theme song on Spotify"
            src={SPOTIFY_EMBED_SRC}
            width="100%"
            height={SPOTIFY_EMBED_HEIGHT}
            loading="eager"
            onLoad={() => setIsLoaded(true)}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            style={{ borderRadius: "12px" }}
            className={`relative z-10 block w-full border-0 transition-opacity duration-300 ease-out ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
    </section>
  );
}

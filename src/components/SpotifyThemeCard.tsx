"use client";

const SPOTIFY_EMBED_SRC =
  "https://open.spotify.com/embed/track/3Ph4PNd4fOYHnCU40PcMgN?utm_source=generator&theme=0";
const SPOTIFY_EMBED_HEIGHT = 152;

export function SpotifyThemeCard() {
  return (
    <section
      aria-label="Samne theme song on Spotify"
      className="mt-6 w-full"
    >
      <p className="mb-3 text-center font-display text-sm leading-snug font-semibold text-[#F5F4F0]">
        While you wait in traffic, tune in to{" "}
        <span className="text-[#FCD144]">Samne&apos;s theme song ♪</span>
      </p>

      <div className="overflow-hidden rounded-xl border border-[#2A2A30] bg-[#151518]">
        <iframe
          title="Samne theme song on Spotify"
          src={SPOTIFY_EMBED_SRC}
          width="100%"
          height={SPOTIFY_EMBED_HEIGHT}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          style={{ borderRadius: "12px" }}
          className="block w-full border-0"
        />
      </div>
    </section>
  );
}

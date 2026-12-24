"use client";

interface SamneLogoProps {
  className?: string;
}

/**
 * Renders the exact Samne Y big.png asset (1538x1538, graphic bbox 1072x204 at x=224, y=672)
 * cropped to its visible mark so it aligns flush-left with zero filters or SVG redraws.
 */
export function SamneLogo({ className = "" }: SamneLogoProps) {
  return (
    <span
      className={`relative block h-6 aspect-[1072/204] overflow-hidden select-none min-[390px]:h-[26px] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/samne-logo.png"
        alt="Samne"
        width={1538}
        height={1538}
        decoding="async"
        className="pointer-events-none absolute top-[-329.41%] left-[-20.9%] h-[753.92%] w-[143.47%] max-w-none"
      />
    </span>
  );
}

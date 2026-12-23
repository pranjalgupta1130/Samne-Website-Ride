"use client";

import { useId } from "react";

interface SamneLogoProps {
  className?: string;
}

export function SamneLogo({ className = "" }: SamneLogoProps) {
  const maskId = useId();

  return (
    <span
      className={`inline-flex h-6 items-center gap-2 select-none min-[390px]:h-[26px] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-full w-auto shrink-0"
        aria-hidden="true"
      >
        <defs>
          <mask id={maskId}>
            <rect width="24" height="24" rx="4" fill="#FFFFFF" />
            <path
              d="M0 12H15M10 7L15 12L10 17"
              stroke="#000000"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </mask>
        </defs>
        <rect
          width="24"
          height="24"
          rx="4"
          fill="#FCD144"
          mask={`url(#${maskId})`}
        />
      </svg>
      <span className="font-display text-[22px] leading-none font-bold tracking-[-0.03em] text-[#FCD144] min-[390px]:text-[24px]">
        Samne
      </span>
    </span>
  );
}

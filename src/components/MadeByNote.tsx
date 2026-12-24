"use client";

import { useId } from "react";
import { ArrowUpRight } from "lucide-react";
import type { TranslationDict } from "@/lib/i18n";

const CONTACT_EMAIL = "dillan@samne.in";

interface MadeByNoteProps {
  copy: TranslationDict["madeBy"];
  /** "/quiz" is where shared links land, so those visitors may not be in an auto. */
  isSharedPage?: boolean;
}

/** Paper permit closing note with an inline circular red SAMNE ink stamp. */
export function MadeByNote({ copy, isSharedPage = false }: MadeByNoteProps) {
  const uid = useId().replace(/:/g, "");
  const topArcId = `samne-stamp-top-${uid}`;
  const bottomArcId = `samne-stamp-bottom-${uid}`;
  const grainMaskId = `samne-stamp-grain-${uid}`;

  const [beforeEmail, afterEmail] = copy.ask.split("{email}");
  const promptText = `${beforeEmail ?? ""}${afterEmail ?? ""}`
    .replace(/\s+/g, " ")
    .trim();

  return (
    <section
      aria-label={isSharedPage ? copy.sharedHeading : copy.heading}
      className="mt-6 w-full"
    >
      <div className="rounded-xl bg-[#0D0D0F] p-1">
        <div className="flex flex-col items-start justify-between gap-4 rounded-[10px] bg-[#FAF8F3] px-4 py-4 text-[#111114] min-[390px]:flex-row min-[390px]:items-center">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] font-semibold tracking-wider text-[#991B1B] uppercase">
              PERMIT // VERIFIED IN-CABIN
            </p>

            <h2 className="mt-1 font-display text-lg leading-snug font-bold tracking-[-0.015em] text-[#111114]">
              {isSharedPage ? copy.sharedHeading : copy.heading}
            </h2>

            <p className="mt-1.5 text-xs leading-relaxed text-[#4B4840]">
              {copy.body}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs">
              {promptText && (
                <span className="text-[11px] text-[#4B4840]">{promptText}</span>
              )}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-[32px] items-center gap-0.5 font-semibold text-[#111114] underline decoration-[#B91C1B]/55 underline-offset-4 transition-colors duration-150 hover:text-[#B91C1B] hover:decoration-[#B91C1B]"
              >
                <span>{CONTACT_EMAIL}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />
              </a>
            </div>
          </div>

          <div className="self-end min-[390px]:self-center">
            <svg
              viewBox="0 0 120 120"
              className="h-[88px] w-[88px] shrink-0 -rotate-10 opacity-90 select-none sm:h-[96px] sm:w-[96px]"
              aria-hidden="true"
            >
              <defs>
                <path id={topArcId} d="M 18,60 A 42,42 0 1,1 102,60" />
                <path id={bottomArcId} d="M 102,60 A 42,42 0 1,1 18,60" />
                <mask id={grainMaskId}>
                  <rect width="120" height="120" fill="#FFFFFF" />
                  <circle cx="26" cy="34" r="1.1" fill="#000000" />
                  <circle cx="88" cy="24" r="0.9" fill="#000000" />
                  <circle cx="42" cy="88" r="1.2" fill="#000000" />
                  <circle cx="94" cy="76" r="1" fill="#000000" />
                  <circle cx="64" cy="14" r="0.8" fill="#000000" />
                  <circle cx="16" cy="68" r="1" fill="#000000" />
                  <circle cx="76" cy="102" r="1.1" fill="#000000" />
                  <line
                    x1="20"
                    y1="52"
                    x2="100"
                    y2="64"
                    stroke="#000000"
                    strokeWidth="0.6"
                    strokeDasharray="2 7"
                  />
                </mask>
              </defs>

              <g
                fill="#C81E1E"
                stroke="#C81E1E"
                mask={`url(#${grainMaskId})`}
              >
                <circle cx="60" cy="60" r="54" fill="none" strokeWidth="2.4" />
                <circle
                  cx="60"
                  cy="60"
                  r="49"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2.5 2.5"
                />
                <circle cx="60" cy="60" r="32" fill="none" strokeWidth="1.4" />

                <circle cx="16" cy="60" r="1.6" stroke="none" />
                <circle cx="104" cy="60" r="1.6" stroke="none" />

                <text
                  fontSize="7.5"
                  fontWeight="700"
                  letterSpacing="1.6"
                  stroke="none"
                  className="font-mono"
                >
                  <textPath
                    href={`#${topArcId}`}
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    MUMBAI • EST. 2026
                  </textPath>
                </text>

                <text
                  fontSize="7"
                  fontWeight="700"
                  letterSpacing="1.4"
                  stroke="none"
                  className="font-mono"
                >
                  <textPath
                    href={`#${bottomArcId}`}
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    AUTHORIZED PERMIT
                  </textPath>
                </text>

                <text
                  x="60"
                  y="65"
                  textAnchor="middle"
                  fontSize="14.5"
                  fontWeight="800"
                  letterSpacing="1.4"
                  stroke="none"
                  className="font-display"
                >
                  SAMNE
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

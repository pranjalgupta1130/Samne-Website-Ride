"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { TranslationDict } from "@/lib/i18n";

interface TrustAndProofProps {
  copy: TranslationDict["proof"];
}

export function TrustAndProof({ copy }: TrustAndProofProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="mt-7 w-full pb-20"
    >
      {/* Clean Simplified Editorial Footer */}
      <footer className="border-t border-[#2A2A30] pt-6">
        <div className="flex w-full items-center justify-between gap-3 pb-4">
          <a
            href="https://samne.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Samne website"
            className="group inline-flex min-h-[44px] items-center rounded-lg border border-transparent py-1 pr-1.5 pl-0 transition-[transform,border-color,box-shadow] duration-150 ease-out hover:border-[#FCD144]/50 hover:shadow-[0_0_12px_rgba(252,209,68,0.2)] active:scale-[0.98]"
          >
            <Image
              src="/images/samne-logo.png"
              alt="Samne"
              width={108}
              height={22}
              className="h-5 w-auto object-contain object-left mix-blend-lighten transition-[transform,filter] duration-150 ease-out group-hover:scale-[1.03] group-hover:brightness-110 min-[390px]:h-[22px]"
            />
          </a>

          <div className="flex items-center gap-2.5">
            <a
              href="https://www.linkedin.com/company/samne"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Samne on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A66C2] text-[#FFFFFF] transition-[transform,filter] duration-150 ease-out hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCD144]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/samne.hq"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Samne on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[radial-gradient(circle_at_25%_105%,#FEDA75_0%,#FA7E1E_30%,#D62976_58%,#962DBF_80%,#4F5BD5_100%)] text-[#FFFFFF] transition-[transform,filter] duration-150 ease-out hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCD144]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        <div className="grid w-full grid-cols-1 items-center gap-3 border-t border-white/10 pt-4 font-mono text-[11px] text-[#A1A1AA] md:grid-cols-3">
          <span className="md:justify-self-start">{copy.location}</span>
          <span className="md:justify-self-center md:text-center">
            {copy.copyright}
          </span>
          <a
            href="mailto:info@samne.in"
            className="w-fit text-[#D4D4D8] no-underline underline-offset-4 transition-colors duration-150 hover:text-[#FCD144] hover:underline md:justify-self-end md:text-right"
          >
            info@samne.in
          </a>
        </div>
      </footer>
    </motion.section>
  );
}

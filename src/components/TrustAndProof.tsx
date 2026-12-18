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
      <footer className="border-t border-[#2A2A30] pt-5">
        <div className="flex items-center justify-between gap-2">
          <a
            href="https://samne.in"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] items-center rounded-lg border border-transparent px-1.5 py-1 transition-[transform,border-color,box-shadow] duration-150 ease-out hover:border-[#FCD144]/50 hover:shadow-[0_0_12px_rgba(252,209,68,0.2)] active:scale-[0.98]"
          >
            <Image
              src="/images/samne-logo.png"
              alt="Samne"
              width={98}
              height={28}
              className="h-7 w-auto object-contain mix-blend-lighten transition-[transform,filter] duration-150 ease-out group-hover:scale-[1.03] group-hover:brightness-110"
            />
          </a>

          <a
            href="https://www.linkedin.com/company/samne"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Samne on LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A66C2] text-[#FFFFFF] transition-[transform,filter] duration-150 ease-out hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-95"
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
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#A1A1AA]">
          <span>{copy.location}</span>
          <span>{copy.copyright}</span>
        </div>
      </footer>
    </motion.section>
  );
}

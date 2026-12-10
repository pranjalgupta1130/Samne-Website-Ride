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
      className="mt-7 w-full space-y-7 pb-20"
    >
      {/* Pilot Track Record Strip (Editorial Divided Columns) */}
      <div className="grid grid-cols-3 divide-x divide-[#2A2A30] border-y border-[#2A2A30] py-4">
        {copy.metrics.map((metric) => (
          <div key={metric.value} className="px-2.5 first:pl-0 last:pr-0">
            <p className="font-mono text-base font-bold text-[#FCD144] tabular-nums">
              {metric.value}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#A1A1AA]">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      {/* How It Works (Editorial Numbered Rules) */}
      <div>
        <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[#F5F4F0]">
          {copy.howHeading}
        </h3>
        <div className="mt-2 divide-y divide-[#2A2A30] border-t border-[#2A2A30]">
          {copy.steps.map((item) => (
            <div key={item.step} className="flex gap-3 py-3.5">
              <span className="font-mono text-sm font-bold text-[#FCD144]">
                {item.step}.
              </span>
              <div>
                <h4 className="font-display text-sm font-bold text-[#F5F4F0]">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#2A2A30] pt-5">
        <div className="flex items-center justify-between">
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
          <span className="font-mono text-[11px] text-[#A3A3A3]">
            {copy.footerTagline}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A3A3A3]">
          <a
            href="https://samne.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-[color,opacity,transform] duration-150 ease-out hover:text-[#FCD144] active:scale-[0.98]"
          >
            samne.in
          </a>
          <a
            href="mailto:dillan@samne.in"
            className="inline-flex min-h-[44px] items-center text-[#FCD144] transition-[opacity,transform] duration-150 ease-out hover:opacity-80 active:scale-[0.98]"
          >
            dillan@samne.in
          </a>
          <a
            href="mailto:pranjal@samne.in"
            className="inline-flex min-h-[44px] items-center text-[#FCD144] transition-[opacity,transform] duration-150 ease-out hover:opacity-80 active:scale-[0.98]"
          >
            pranjal@samne.in
          </a>
        </div>
      </footer>
    </motion.section>
  );
}

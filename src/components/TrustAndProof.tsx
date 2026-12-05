"use client";

import Image from "next/image";
import { motion } from "motion/react";

const PILOT_METRICS = [
  {
    value: "500+",
    label: "Organic QR scans logged in 50-auto pilot",
  },
  {
    value: "12–15 Min",
    label: "Uninterrupted captive dwell time per ride",
  },
  {
    value: "100%",
    label: "Geotagged photo verification & live QR analytics",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Backlit Creative Prep",
    description:
      "Share your campaign goal and QR destination. We format your artwork for high-contrast, glare-free illumination inside the cabin.",
  },
  {
    step: "02",
    title: "Eye-Level Cabin Rollout",
    description:
      "Installed directly facing passengers across active Mumbai auto routes within 72 hours, capturing 12–15 minutes of undivided ride time.",
  },
  {
    step: "03",
    title: "Verified Proof & Live Scans",
    description:
      "Track real-time QR engagement alongside geotagged installation photos for complete on-ground accountability.",
  },
];

export function TrustAndProof() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="mt-7 w-full space-y-7 pb-20"
    >
      {/* Pilot Track Record Strip */}
      <div className="grid grid-cols-3 gap-2">
        {PILOT_METRICS.map((metric) => (
          <div
            key={metric.value}
            className="rounded-xl border border-[#222222] bg-[#0D0D0D] p-3 transition-[border-color] duration-150 ease-out hover:border-[#FCD144]/40"
          >
            <p className="font-mono text-base font-bold text-[#FCD144] tabular-nums">
              {metric.value}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#A3A3A3]">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div>
        <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[#FFFFFF]">
          How it works
        </h3>
        <div className="mt-3 space-y-2.5">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="flex gap-3 rounded-xl border border-[#222222] bg-[#0D0D0D] p-3.5 transition-[border-color] duration-150 ease-out hover:border-[#FCD144]/40"
            >
              <span className="font-mono text-sm font-bold text-[#FCD144]">
                {item.step}.
              </span>
              <div>
                <h4 className="font-display text-sm font-bold text-[#FFFFFF]">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs leading-relaxed text-[#A3A3A3]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Black & Yellow Footer */}
      <footer className="border-t border-[#222222] pt-5">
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
              className="h-7 w-auto object-contain transition-[transform,filter] duration-150 ease-out group-hover:scale-[1.03] group-hover:brightness-110"
            />
          </a>
          <span className="font-mono text-[11px] text-[#A3A3A3]">
            Samne • Mumbai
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

"use client";

import Image from "next/image";
import type { Lang } from "@/lib/i18n";

const LANG_OPTIONS: Array<{ code: Lang; label: string }> = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
];

interface HeaderBarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function HeaderBar({ lang, onChangeLang }: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#2A2A30] bg-[#0D0D0F]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[430px] items-center justify-between gap-2 px-4 py-2">
        <a
          href="https://samne.in"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[44px] shrink-0 items-center rounded-lg border border-transparent bg-transparent py-1 pr-1 pl-0 transition-[transform,border-color,box-shadow] duration-150 ease-out hover:border-[#FCD144]/50 hover:shadow-[0_0_12px_rgba(252,209,68,0.2)] active:scale-[0.98] focus:outline-none"
          aria-label="Visit Samne website"
        >
          <Image
            src="/images/samne-logo.png"
            alt="Samne"
            width={108}
            height={22}
            preload
            className="h-5 w-auto object-contain object-left mix-blend-lighten transition-[transform,filter] duration-150 ease-out group-hover:scale-[1.03] group-hover:brightness-110 min-[390px]:h-[22px]"
          />
        </a>

        <div
          role="group"
          aria-label="Select language"
          className="inline-flex shrink-0 items-center rounded-full border border-[#2A2A30]/80 bg-[#151518]/80 p-0.5"
        >
          {LANG_OPTIONS.map((opt) => {
            const active = lang === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeLang(opt.code)}
                className={`min-h-[28px] whitespace-nowrap rounded-full px-1.5 py-0.5 font-mono text-[10px] transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                  active
                    ? "bg-[#FCD144] font-semibold text-[#0D0D0F]"
                    : "font-medium text-[#8E8E98] hover:text-[#E4E4E7]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}

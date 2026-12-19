"use client";

import Image from "next/image";
import type { Lang } from "@/lib/i18n";

const DEFAULT_WHATSAPP_MESSAGE =
  "Hi there, I’m interested in exploring a campaign with Samne. My company is [_ _ _], and I’d love to understand whether the format could be a good fit for our brand. Could you share more details?";

const CONTACT_WHATSAPP_URL = `https://wa.me/917506698348?text=${encodeURIComponent(
  DEFAULT_WHATSAPP_MESSAGE
)}`;

const LANG_OPTIONS: Array<{ code: Lang; label: string }> = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
];

interface HeaderBarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  contactLabel: string;
}

export function HeaderBar({
  lang,
  onChangeLang,
  contactLabel,
}: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#2A2A30] bg-[#0D0D0F]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[430px] items-center justify-between gap-2 px-3 py-2">
        <a
          href="https://samne.in"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[44px] shrink-0 items-center rounded-lg border border-transparent bg-transparent px-1 py-1 transition-[transform,border-color,box-shadow] duration-150 ease-out hover:border-[#FCD144]/50 hover:shadow-[0_0_12px_rgba(252,209,68,0.2)] active:scale-[0.98] focus:outline-none"
          aria-label="Visit Samne website"
        >
          <Image
            src="/images/samne-logo.png"
            alt="Samne"
            width={153}
            height={36}
            preload
            className="h-8 w-auto object-contain mix-blend-lighten transition-[transform,filter] duration-150 ease-out group-hover:scale-[1.03] group-hover:brightness-110 min-[390px]:h-9"
          />
        </a>

        <div className="flex shrink-0 items-center gap-1.5">
          <div
            role="group"
            aria-label="Select language"
            className="inline-flex items-center rounded-full border border-[#2A2A30]/80 bg-[#151518]/80 p-0.5"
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

          <a
            href={CONTACT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[32px] shrink-0 items-center whitespace-nowrap rounded-lg border border-[#FCD144]/75 bg-[#151518] px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-tight text-[#FCD144] transition-[transform,background-color,color,border-color,box-shadow] duration-150 ease-out hover:border-[#FCD144] hover:bg-[#FCD144] hover:text-[#0D0D0F] hover:shadow-[0_0_0_1px_#FCD144] active:scale-[0.98] active:bg-[#E2B82E]"
          >
            {contactLabel}
          </a>
        </div>
      </div>
    </header>
  );
}

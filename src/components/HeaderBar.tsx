"use client";

import Image from "next/image";

const CONTACT_WHATSAPP_URL =
  "https://wa.me/917506698348?text=Hi%2C%20I%20would%20like%20to%20connect%20with%20you";

export function HeaderBar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#26262B] bg-[#0A0A0B]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[430px] items-center justify-between gap-2 px-4 py-2.5">
        <a
          href="https://samne.in"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[44px] items-center rounded-lg border border-transparent bg-transparent px-1.5 py-1 transition-[transform,border-color,box-shadow] duration-150 ease-out hover:border-[#FCD144]/50 hover:shadow-[0_0_12px_rgba(252,209,68,0.2)] active:scale-[0.98] focus:outline-none"
          aria-label="Visit Samne website"
        >
          <Image
            src="/images/samne-logo.png"
            alt="Samne"
            width={112}
            height={32}
            priority
            className="h-8 w-auto object-contain transition-[transform,filter] duration-150 ease-out group-hover:scale-[1.03] group-hover:brightness-110"
          />
        </a>

        <a
          href={CONTACT_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#FCD144]/80 bg-[#121215] px-4 py-2 font-mono text-xs font-semibold tracking-tight text-[#FCD144] transition-[transform,background-color,color,border-color,box-shadow] duration-150 ease-out hover:border-[#FCD144] hover:bg-[#FCD144] hover:text-[#0A0A0B] hover:shadow-[0_0_0_1px_#FCD144] active:scale-[0.98] active:bg-[#E2B82E]"
        >
          Contact Us
        </a>
      </div>
    </header>
  );
}

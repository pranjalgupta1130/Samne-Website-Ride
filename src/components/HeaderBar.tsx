"use client";

import Image from "next/image";

const CONTACT_WHATSAPP_URL =
  "https://wa.me/917506698348?text=Hi%2C%20I%20would%20like%20to%20connect%20with%20you";

export function HeaderBar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#222222] bg-[#000000]">
      <div className="mx-auto flex max-w-[430px] items-center justify-between gap-2 px-4 py-2.5">
        <a
          href="https://samne.in"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center bg-[#000000] focus:outline-none"
          aria-label="Visit Samne website"
        >
          <Image
            src="/images/samne-logo.png"
            alt="Samne"
            width={112}
            height={32}
            priority
            className="h-8 w-auto object-contain"
          />
        </a>

        <a
          href={CONTACT_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#FCD144] bg-[#000000] px-4 py-2 font-mono text-xs font-semibold tracking-tight text-[#FCD144] transition-colors active:bg-[#FCD144] active:text-[#000000]"
        >
          Contact Us
        </a>
      </div>
    </header>
  );
}

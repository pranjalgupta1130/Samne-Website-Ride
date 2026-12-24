"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, FileText } from "lucide-react";
import type { TranslationDict } from "@/lib/i18n";

interface BrandPitchSectionProps {
  autoId: string | null;
  zone: string | null;
  copy: TranslationDict["brands"];
  eyebrowOverride?: string;
}

export function BrandPitchSection({
  autoId,
  zone,
  copy,
  eyebrowOverride,
}: BrandPitchSectionProps) {
  const [showKitForm, setShowKitForm] = useState(false);

  const [brandName, setBrandName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const defaultWhatsappMessage =
    "Hi there, I’m interested in exploring a campaign with Samne. My company is [_ _ _], and I’d love to understand whether the format could be a good fit for our brand. Could you share more details?";
  const chatWhatsappUrl = `https://wa.me/917506698348?text=${encodeURIComponent(
    defaultWhatsappMessage
  )}`;

  const handleMediaKitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanBrand = brandName.trim();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanDesignation = designation.trim();
    const cleanNotes = notes.trim();

    if (!cleanBrand || !cleanName || !cleanEmail || !cleanDesignation) {
      setSubmitError(copy.requiredError);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName: cleanBrand,
          name: cleanName,
          email: cleanEmail,
          designation: cleanDesignation,
          notes: cleanNotes || undefined,
          auto_id: autoId,
          zone,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        emailSent?: boolean;
        recorded_at?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setSubmitError(data.error ?? copy.retryError);
      } else {
        const stamp = data.recorded_at
          ? ` (${new Date(data.recorded_at).toLocaleTimeString("en-IN", {
              timeZone: "Asia/Kolkata",
              hour: "2-digit",
              minute: "2-digit",
            })} IST)`
          : "";
        const statusMsg =
          data.emailSent === false
            ? copy.queuedSuccess.replace("{email}", cleanEmail)
            : copy.sentSuccess.replace("{email}", cleanEmail);
        setSubmitSuccess(`${statusMsg}${stamp}`);
        setBrandName("");
        setName("");
        setEmail("");
        setDesignation("");
        setNotes("");
      }
    } catch {
      setSubmitError(copy.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.section
      id="for-brands"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="mt-8 w-full border-t-2 border-[#FCD144] bg-[#151518] px-4 py-5"
    >
      {/* 1. What You Just Scanned Showcase (Right After Quiz) */}
      <div>
        <p className="font-mono text-xs font-medium text-[#FCD144]">
          {eyebrowOverride ?? copy.scannedEyebrow}
        </p>
        <h2 className="mt-1.5 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-[#F5F4F0]">
          {copy.scannedHeading}
        </h2>
        <p className="mt-2 text-sm text-[#A1A1AA]">{copy.scannedSubcopy}</p>

        <div className="mt-4 overflow-hidden rounded-xl border border-[#2A2A30] bg-[#0D0D0F]">
          <div className="relative aspect-square w-full bg-[#0D0D0F]">
            <Image
              src="/images/samne-cabin-night.jpg"
              alt="Illuminated in-cabin Samne display inside a Mumbai auto-rickshaw"
              fill
              sizes="(max-width: 430px) 92vw, 400px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 2. Put Your Brand Heading + Request Media Kit Form */}
      <div className="mt-7 border-t border-[#2A2A30] pt-6">
        <h3 className="font-display text-xl leading-snug font-bold tracking-[-0.02em] text-[#F4F4F5]">
          {copy.heading}
        </h3>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowKitForm((prev) => !prev)}
            aria-expanded={showKitForm}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FCD144] px-4 py-3 font-display text-sm font-bold text-[#0D0D0F] transition-[transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#E2B82E] active:translate-y-0 active:scale-[0.98]"
          >
            <FileText className="h-4 w-4 shrink-0" strokeWidth={2} />
            <span>{copy.mediaKitBtn}</span>
          </button>

          <AnimatePresence>
            {showKitForm && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <form
                  onSubmit={handleMediaKitSubmit}
                  className="mt-3 space-y-3 rounded-xl border border-[#2A2A30] bg-[#0D0D0F] p-3.5"
                >
                  <div>
                    <label
                      htmlFor="lead-company-name"
                      className="mb-1 block font-mono text-[11px] font-medium text-[#F5F4F0]"
                    >
                      {copy.brandLabel} <span className="text-[#FCD144]">*</span>
                    </label>
                    <input
                      id="lead-company-name"
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder={copy.brandLabel}
                      className="min-h-[44px] w-full rounded-lg border border-[#2A2A30] bg-[#151518] px-3 text-sm text-[#F5F4F0] placeholder:text-[#A1A1AA] focus:border-[#FCD144] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-person-name"
                      className="mb-1 block font-mono text-[11px] font-medium text-[#F5F4F0]"
                    >
                      {copy.personLabel} <span className="text-[#FCD144]">*</span>
                    </label>
                    <input
                      id="lead-person-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.personLabel}
                      className="min-h-[44px] w-full rounded-lg border border-[#2A2A30] bg-[#151518] px-3 text-sm text-[#F5F4F0] placeholder:text-[#A1A1AA] focus:border-[#FCD144] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email-id"
                      className="mb-1 block font-mono text-[11px] font-medium text-[#F5F4F0]"
                    >
                      {copy.emailLabel} <span className="text-[#FCD144]">*</span>
                    </label>
                    <input
                      id="lead-email-id"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.emailLabel}
                      className="min-h-[44px] w-full rounded-lg border border-[#2A2A30] bg-[#151518] px-3 text-sm text-[#F5F4F0] placeholder:text-[#A1A1AA] focus:border-[#FCD144] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-designation"
                      className="mb-1 block font-mono text-[11px] font-medium text-[#F5F4F0]"
                    >
                      {copy.designationLabel}{" "}
                      <span className="text-[#FCD144]">*</span>
                    </label>
                    <input
                      id="lead-designation"
                      type="text"
                      required
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      placeholder={copy.designationLabel}
                      className="min-h-[44px] w-full rounded-lg border border-[#2A2A30] bg-[#151518] px-3 text-sm text-[#F5F4F0] placeholder:text-[#A1A1AA] focus:border-[#FCD144] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-optional-notes"
                      className="mb-1 block font-mono text-[11px] font-medium text-[#A1A1AA]"
                    >
                      {copy.notesLabel}
                    </label>
                    <input
                      id="lead-optional-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={copy.notesLabel}
                      className="min-h-[44px] w-full rounded-lg border border-[#2A2A30] bg-[#151518] px-3 text-sm text-[#F5F4F0] placeholder:text-[#A1A1AA] focus:border-[#FCD144] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#FCD144] px-4 text-xs font-bold text-[#0D0D0F] transition-[transform,background-color] duration-150 ease-out hover:bg-[#E2B82E] active:scale-[0.98] disabled:opacity-60"
                  >
                    {submitting ? copy.sending : copy.sendBtn}
                  </button>

                  {submitSuccess && (
                    <p className="flex items-center gap-1.5 text-xs text-[#FCD144]">
                      <Check className="h-4 w-4 shrink-0" strokeWidth={2} />
                      <span>{submitSuccess}</span>
                    </p>
                  )}
                  {submitError && (
                    <p className="text-xs text-[#FCD144]">{submitError}</p>
                  )}
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 3. Callout Prompt Card (At the End Above the Footer) */}
      <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-[#2A2A30] bg-[#0D0D0F] p-4">
        <p className="text-xs leading-relaxed font-medium text-[#F5F4F0]">
          {copy.chatPrompt}
        </p>
        <a
          href={chatWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl bg-[#FCD144] text-[#0D0D0F] transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#E2B82E] active:translate-y-0 active:scale-95"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
        </a>
      </div>
    </motion.section>
  );
}

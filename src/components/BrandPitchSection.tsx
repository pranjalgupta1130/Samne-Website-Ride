"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, FileText, MessageCircle } from "lucide-react";

type FleetTier = "20" | "50" | "100";

interface TierInfo {
  label: string;
  badge?: string;
  passengers: string;
  exposure: string;
  summary: string;
}

const FLEET_TIERS: Record<FleetTier, TierInfo> = {
  "20": {
    label: "20 Autos",
    passengers: "21,600",
    exposure: "~4,300+ hrs",
    summary: "Hyperlocal corridor test",
  },
  "50": {
    label: "50 Autos",
    badge: "Popular",
    passengers: "54,000",
    exposure: "~10,800+ hrs",
    summary: "Western Suburbs dominance",
  },
  "100": {
    label: "100 Autos",
    passengers: "1,08,000",
    exposure: "~21,600+ hrs",
    summary: "High-frequency city cluster blitz",
  },
};

interface BrandPitchSectionProps {
  autoId: string | null;
  zone: string | null;
}

export function BrandPitchSection({ autoId, zone }: BrandPitchSectionProps) {
  const [selectedTier, setSelectedTier] = useState<FleetTier>("50");
  const [showKitForm, setShowKitForm] = useState(false);

  const [brandName, setBrandName] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const tier = FLEET_TIERS[selectedTier];
  const whatsappText = encodeURIComponent(
    `Hi, I scanned the auto QR and want details for a ${selectedTier}-auto Mumbai campaign.`
  );
  const whatsappUrl = `https://wa.me/917506698348?text=${whatsappText}`;

  const handleMediaKitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanBrand = brandName.trim();
    const cleanName = name.trim();
    const cleanContact = contact.trim();

    if (!cleanBrand || !cleanName || !cleanContact) {
      setSubmitError("Brand Name, Person Name, and Phone / Email are required.");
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
          contact: cleanContact,
          fleetTier: selectedTier,
          auto_id: autoId,
          zone,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        recorded_at?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setSubmitError(data.error ?? "Please fill in all 3 fields.");
      } else {
        const stamp = data.recorded_at
          ? ` (${new Date(data.recorded_at).toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
          })} IST)`
          : "";
        setSubmitSuccess(
          `${data.message ?? "Media kit requested! We will reach out shortly."}${stamp}`
        );
        setBrandName("");
        setName("");
        setContact("");
      }
    } catch {
      setSubmitError("Network error — please try WhatsApp or retry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.section
      id="for-brands"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="mt-7 w-full rounded-xl border border-[#FCD144] bg-[#0D0D0D] p-4"
    >
      <p className="font-mono text-xs font-medium text-[#FCD144]">
        For brands and agencies
      </p>

      <h2 className="mt-2 font-display text-xl leading-snug font-bold tracking-[-0.02em] text-[#FFFFFF]">
        Put your brand inside 50+ Mumbai autos
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
        You just saw how commuters engage with what’s right in front of them.
        Run an illuminated, QR-tracked campaign with 12–15 minutes of captive
        eye-level attention per ride.
      </p>

      <div
        role="tablist"
        aria-label="Select Mumbai auto fleet size"
        className="mt-4 grid grid-cols-3 gap-1.5 rounded-lg border border-[#222222] bg-[#000000] p-1"
      >
        {(["20", "50", "100"] as FleetTier[]).map((key) => {
          const item = FLEET_TIERS[key];
          const active = selectedTier === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedTier(key)}
              className={`flex min-h-[44px] flex-col items-center justify-center rounded-md px-2 py-1.5 text-center transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.98] ${active
                  ? "bg-[#FCD144] text-[#000000]"
                  : "bg-transparent text-[#FFFFFF] hover:bg-[#141414] active:bg-[#141414]"
                }`}
            >
              <span className="font-display text-xs font-bold">
                {item.label}
              </span>
              {item.badge && (
                <span
                  className={`font-mono text-[9px] uppercase ${active ? "text-[#000000]/80" : "text-[#FCD144]"
                    }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedTier}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="mt-3 rounded-lg border border-[#222222] bg-[#000000] p-3.5"
        >
          <div className="grid grid-cols-2 gap-3 border-b border-[#222222] pb-2.5 tabular-nums">
            <div>
              <p className="font-mono text-lg font-bold text-[#FCD144]">
                {tier.passengers}
              </p>
              <p className="mt-0.5 text-[11px] text-[#A3A3A3]">
                Monthly captive passengers
              </p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#FFFFFF]">
                {tier.exposure}
              </p>
              <p className="mt-0.5 text-[11px] text-[#A3A3A3]">
                Eye-level exposure
              </p>
            </div>
          </div>
          <p className="mt-2 font-mono text-xs text-[#FCD144]">
            • {tier.summary}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 space-y-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#FCD144] px-4 py-3 font-display text-sm font-bold text-[#000000] transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#E2B82E] active:translate-y-0 active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2} />
          <span>Book Pilot on WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setShowKitForm((prev) => !prev)}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#222222] bg-[#000000] px-4 py-3 font-display text-sm font-semibold text-[#FFFFFF] transition-[transform,border-color,color] duration-150 ease-out hover:border-[#FCD144] hover:text-[#FCD144] active:scale-[0.98]"
        >
          <FileText className="h-4 w-4 text-[#FCD144]" strokeWidth={1.75} />
          <span>Request Media Kit &amp; Pricing</span>
        </button>
      </div>

      <AnimatePresence>
        {showKitForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="overflow-hidden"
          >
            <form
              onSubmit={handleMediaKitSubmit}
              className="mt-3 space-y-2.5 rounded-lg border border-[#222222] bg-[#000000] p-3.5"
            >
              <input
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Brand Name"
                aria-label="Brand Name"
                className="min-h-[44px] w-full rounded-lg border border-[#222222] bg-[#0D0D0D] px-3 text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3] focus:border-[#FCD144] focus:outline-none"
              />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Person Name"
                aria-label="Person Name"
                className="min-h-[44px] w-full rounded-lg border border-[#222222] bg-[#0D0D0D] px-3 text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3] focus:border-[#FCD144] focus:outline-none"
              />
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone / Email"
                aria-label="Phone or Email"
                className="min-h-[44px] w-full rounded-lg border border-[#222222] bg-[#0D0D0D] px-3 text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3] focus:border-[#FCD144] focus:outline-none"
              />

              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#FCD144] px-4 text-xs font-bold text-[#000000] transition-[transform,background-color] duration-150 ease-out hover:bg-[#E2B82E] active:scale-[0.98] disabled:opacity-60"
              >
                {submitting
                  ? "Sending..."
                  : `Send ${selectedTier}-Auto Media Kit`}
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
    </motion.section>
  );
}

"use client";

import { useRef, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { motion } from "motion/react";
import { toPng } from "html-to-image";
import { Download, Share2 } from "lucide-react";
import type { LocalizedMessage, ScoreIdentity, TranslationDict } from "@/lib/i18n";

interface RideReceiptCardProps {
  copy: TranslationDict["scoreCard"];
  istTimestamp: string;
  message?: LocalizedMessage;
  score: number;
  totalQuestions: number;
  identity: ScoreIdentity;
  showRevealedMessage?: boolean;
  shareUrl?: string;
}

export function RideReceiptCard({
  copy,
  istTimestamp,
  message,
  score,
  totalQuestions,
  identity,
  showRevealedMessage = true,
  shareUrl = "https://mumbai.samne.in/quiz",
}: RideReceiptCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  const exportImage = async (mode: "download" | "share") => {
    if (!cardRef.current || isExporting) return;
    if (mode === "share") {
      sendGAEvent("event", "quiz_share", {});
    }
    setIsExporting(true);
    setExportStatus(null);

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#000000",
      });

      const response = await fetch(dataUrl);
      const blob = await response.blob();
      const file = new File([blob], "samne-mumbaikar-score.png", {
        type: "image/png",
      });

      if (
        mode === "share" &&
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function"
      ) {
        const shareText = `I got ${score}/${totalQuestions} on the Mumbaikar Quiz!\n\nThink you know Mumbai better than me? 🤔\n\nTake the quiz: ${shareUrl}`;

        const canShareFile =
          typeof navigator.canShare === "function" &&
          navigator.canShare({ files: [file] });

        if (canShareFile) {
          await navigator.share({
            title: `${score}/${totalQuestions} — ${identity.title}`,
            text: shareText,
            files: [file],
          });
          setExportStatus(copy.sharedStatus);
          return;
        }

        await navigator.share({
          title: `${score}/${totalQuestions} — ${identity.title}`,
          text: shareText,
        });
        setExportStatus(copy.sharedStatus);
        return;
      }

      const link = document.createElement("a");
      link.download = "samne-mumbaikar-score.png";
      link.href = dataUrl;
      link.click();
      setExportStatus(copy.downloadedStatus);
    } catch {
      setExportStatus(copy.errorStatus);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 30 }}
      className="mt-6 w-full"
    >
      {/* Shareable Viral Score Card & Thermal Slip */}
      <div ref={cardRef} className="w-full overflow-hidden bg-[#0D0D0F] p-1">
        <div className="ticket-edge-top w-full bg-[#FBF8F1]" />
        <div className="bg-[#FBF8F1] px-4 py-4 text-[#141416]">
          <div className="flex items-center justify-between border-b border-dashed border-[#D6D0C4] pb-3">
            <span className="font-mono text-xs font-bold tracking-wider text-[#141416] uppercase">
              {copy.header}
            </span>
          </div>

          {/* Score & Identity */}
          <div className="mt-3 border-b border-dashed border-[#D6D0C4] pb-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-[#6B675E] uppercase">
                {copy.scoreLabel}
              </span>
              <span className="font-mono text-2xl font-extrabold text-[#141416] tabular-nums">
                {score}/{totalQuestions}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-lg leading-snug font-bold text-[#141416]">
              {identity.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4B4840]">
              {identity.tagline}
            </p>
          </div>

          <div className="mt-3 space-y-2 border-b border-dashed border-[#D6D0C4] pb-3 font-mono text-xs tabular-nums">
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#6B675E]">{copy.istTimeLabel}</span>
              <span className="text-right font-medium text-[#141416]">
                {istTimestamp}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#6B675E]">{copy.areaLabel}</span>
              <span className="text-right font-semibold text-[#141416]">
                {copy.areaValue}
              </span>
            </div>
          </div>

          {showRevealedMessage && message && (
            <div className="mt-3 border-b border-dashed border-[#D6D0C4] pb-3">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6B675E] uppercase">
                {copy.revealedMsgLabel}
              </p>
              <p className="mt-1 text-sm leading-relaxed font-medium text-[#141416]">
                {message.body}
              </p>
            </div>
          )}

          <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#6B675E]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#141416]">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="ig-brand-grad"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#F58529" />
                    <stop offset="35%" stopColor="#DD2A7B" />
                    <stop offset="70%" stopColor="#8134AF" />
                    <stop offset="100%" stopColor="#515BD4" />
                  </linearGradient>
                </defs>
                <rect
                  width="24"
                  height="24"
                  rx="6"
                  fill="url(#ig-brand-grad)"
                />
                <rect
                  x="5.25"
                  y="5.25"
                  width="13.5"
                  height="13.5"
                  rx="4"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3.2"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <circle cx="16.2" cy="7.8" r="1" fill="#FFFFFF" />
              </svg>
              <span>samne.hq</span>
            </span>
            <span className="font-bold text-[#141416]">Samne • Mumbai</span>
          </div>
        </div>
        <div className="ticket-edge-bottom w-full bg-[#FBF8F1]" />
      </div>

      {/* 1-Tap Download Card (PNG) & Share Buttons */}
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => void exportImage("download")}
          disabled={isExporting}
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#FCD144] px-2.5 py-2.5 text-center font-display text-xs leading-tight font-bold text-[#141416] transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#E2B82E] active:translate-y-0 active:scale-[0.98] disabled:opacity-60"
        >
          <Download className="h-4 w-4 shrink-0" strokeWidth={2} />
          <span>{isExporting ? copy.generatingBtn : copy.downloadBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => void exportImage("share")}
          disabled={isExporting}
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[#FCD144] bg-[#151518] px-2.5 py-2.5 text-center font-display text-xs leading-tight font-bold text-[#FCD144] transition-[transform,background-color,color] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#FCD144] hover:text-[#141416] active:translate-y-0 active:scale-[0.98] disabled:opacity-60"
        >
          <Share2 className="h-4 w-4 shrink-0" strokeWidth={2} />
          <span>{copy.shareBtn}</span>
        </button>
      </div>

      {exportStatus && (
        <p className="mt-1.5 text-center font-mono text-[11px] text-[#FCD144]">
          {exportStatus}
        </p>
      )}
    </motion.section>
  );
}

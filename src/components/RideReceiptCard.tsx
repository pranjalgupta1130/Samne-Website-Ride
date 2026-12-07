"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { toPng } from "html-to-image";
import { Share2, Download } from "lucide-react";
import type { CommuteMessage } from "@/lib/messages";

interface RideReceiptCardProps {
  corridorLabel: string;
  istTimestamp: string;
  message: CommuteMessage;
  selectedVote: string;
  selectedEnergy: string;
  riderNote: string | null;
}

export function RideReceiptCard({
  corridorLabel,
  istTimestamp,
  message,
  selectedVote,
  selectedEnergy,
  riderNote,
}: RideReceiptCardProps) {
  const receiptRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  const handleShareReceipt = async () => {
    if (!receiptRef.current || isExporting) return;
    setIsExporting(true);
    setExportStatus(null);

    try {
      const dataUrl = await toPng(receiptRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#000000",
      });

      const response = await fetch(dataUrl);
      const blob = await response.blob();
      const file = new File([blob], "samne-ride-receipt.png", {
        type: "image/png",
      });

      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: "My Ride Receipt",
          text: `Mumbai Auto Ride • ${corridorLabel}`,
          files: [file],
        });
        setExportStatus("Shared!");
      } else {
        const link = document.createElement("a");
        link.download = "samne-ride-receipt.png";
        link.href = dataUrl;
        link.click();
        setExportStatus("Receipt PNG downloaded!");
      }
    } catch {
      setExportStatus("Tap & hold receipt or try again.");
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
      {/* Authentic Warm Cream Thermal Fare Slip */}
      <div ref={receiptRef} className="w-full overflow-hidden bg-[#0D0D0F] p-1">
        <div className="ticket-edge-top w-full bg-[#FBF8F1]" />
        <div className="bg-[#FBF8F1] px-4 py-4 text-[#141416]">
          <div className="flex items-center justify-between border-b border-dashed border-[#D6D0C4] pb-3">
            <span className="font-mono text-xs font-bold tracking-wider text-[#141416] uppercase">
              TRANSIT RECEIPT
            </span>
            <span className="bg-[#FCD144] px-2 py-0.5 font-mono text-[10px] font-bold text-[#141416] uppercase">
              METER ACTIVE • ZERO SURGE
            </span>
          </div>

          <div className="mt-3 space-y-2 border-b border-dashed border-[#D6D0C4] pb-3 font-mono text-xs tabular-nums">
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#6B675E]">IST TIME:</span>
              <span className="text-right font-medium text-[#141416]">
                {istTimestamp}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#6B675E]">AREA:</span>
              <span className="text-right font-semibold text-[#141416]">
                {corridorLabel}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#6B675E]">COMMUTE POLL PICK:</span>
              <span className="text-right font-bold text-[#141416]">
                {selectedVote}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#6B675E]">BACKSEAT ENERGY:</span>
              <span className="text-right font-semibold text-[#141416]">
                {selectedEnergy}
              </span>
            </div>
          </div>

          <div className="mt-3 border-b border-dashed border-[#D6D0C4] pb-3">
            <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6B675E] uppercase">
              REVEALED MESSAGE
            </p>
            <p className="mt-1 text-sm leading-relaxed font-medium text-[#141416]">
              {message.body}
            </p>
          </div>

          <div className="mt-3 border-b border-dashed border-[#D6D0C4] pb-3">
            <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6B675E] uppercase">
              NOTE FOR NEXT RIDER
            </p>
            {riderNote ? (
              <p className="mt-1 text-xs leading-relaxed font-semibold text-[#141416]">
                “{riderNote}”
              </p>
            ) : (
              <p className="mt-1 inline-block border border-[#141416]/40 bg-[#FCD144]/40 px-2 py-0.5 font-mono text-[10px] font-bold text-[#141416] uppercase">
                PASSED ON GOOD VIBES
              </p>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#6B675E]">
            <span>IN-AUTO TRANSIT MEDIA</span>
            <span className="font-bold text-[#141416]">samne.in/ride</span>
          </div>
        </div>
        <div className="ticket-edge-bottom w-full bg-[#FBF8F1]" />
      </div>

      <button
        type="button"
        onClick={handleShareReceipt}
        disabled={isExporting}
        className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FCD144] px-4 py-3 font-display text-sm font-bold text-[#141416] transition-[transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#E2B82E] active:translate-y-0 active:scale-[0.98] disabled:opacity-60"
      >
        {isExporting ? (
          <span>Generating Receipt PNG...</span>
        ) : (
          <>
            <Share2 className="h-4 w-4" strokeWidth={2} />
            <span>Share Receipt (Instagram / WhatsApp)</span>
            <Download className="h-4 w-4" strokeWidth={2} />
          </>
        )}
      </button>

      {exportStatus && (
        <p className="mt-1.5 text-center font-mono text-[11px] text-[#FCD144]">
          {exportStatus}
        </p>
      )}
    </motion.section>
  );
}

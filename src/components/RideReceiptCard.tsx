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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="mt-5 w-full"
    >
      <div ref={receiptRef} className="w-full overflow-hidden bg-[#000000] p-1">
        <div className="ticket-edge-top w-full bg-[#0D0D0D]" />
        <div className="border-x border-[#222222] bg-[#0D0D0D] px-4 py-4">
          <div className="flex items-center justify-between border-b border-dashed border-[#2A2A2A] pb-3">
            <span className="font-mono text-xs font-bold tracking-wider text-[#FCD144] uppercase">
              TRANSIT RECEIPT
            </span>
            <span className="border border-[#FCD144]/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FCD144] uppercase">
              METER ACTIVE • ZERO SURGE
            </span>
          </div>

          <div className="mt-3 space-y-2.5 border-b border-dashed border-[#2A2A2A] pb-3 font-mono text-xs tabular-nums">
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#A3A3A3]">IST TIME:</span>
              <span className="text-right text-[#FFFFFF]">{istTimestamp}</span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#A3A3A3]">AREA:</span>
              <span className="text-right font-semibold text-[#FFFFFF]">
                {corridorLabel}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#A3A3A3]">COMMUTE POLL PICK:</span>
              <span className="text-right font-semibold text-[#FCD144]">
                {selectedVote}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#A3A3A3]">BACKSEAT ENERGY:</span>
              <span className="text-right font-semibold text-[#FFFFFF]">
                {selectedEnergy}
              </span>
            </div>
          </div>

          <div className="mt-3 border-b border-dashed border-[#2A2A2A] pb-3">
            <p className="font-mono text-[10px] tracking-wider text-[#A3A3A3] uppercase">
              REVEALED MESSAGE
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#FFFFFF]">
              {message.body}
            </p>
          </div>

          <div className="mt-3 border-b border-dashed border-[#2A2A2A] pb-3">
            <p className="font-mono text-[10px] tracking-wider text-[#A3A3A3] uppercase">
              NOTE FOR NEXT RIDER
            </p>
            {riderNote ? (
              <p className="mt-1 text-xs leading-relaxed text-[#FCD144]">
                “{riderNote}”
              </p>
            ) : (
              <p className="mt-1 inline-block border border-[#FCD144]/50 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FCD144] uppercase">
                PASSED ON GOOD VIBES
              </p>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#A3A3A3]">
            <span>IN-AUTO TRANSIT MEDIA</span>
            <span className="font-semibold text-[#FCD144]">samne.in/ride</span>
          </div>
        </div>
        <div className="ticket-edge-bottom w-full bg-[#0D0D0D]" />
      </div>

      <button
        type="button"
        onClick={handleShareReceipt}
        disabled={isExporting}
        className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FCD144] px-4 py-3 font-display text-sm font-bold text-[#000000] transition-[transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#E2B82E] active:translate-y-0 active:scale-[0.98] disabled:opacity-60"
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

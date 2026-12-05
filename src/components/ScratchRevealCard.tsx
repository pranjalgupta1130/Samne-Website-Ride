"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";

interface ScratchRevealCardProps {
  message: {
    id: string;
    tag: string;
    headline: string;
    body: string;
  };
  isRevealed: boolean;
  onReveal: () => void;
}

const SCRATCH_THRESHOLD = 0.5;

export function ScratchRevealCard({
  message,
  isRevealed,
  onReveal,
}: ScratchRevealCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const hasTriggeredRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [foilFaded, setFoilFaded] = useState(isRevealed);

  const triggerReveal = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    setFoilFaded(true);

    try {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.45 },
        colors: ["#FCD144", "#FFFFFF", "#E2B82E"],
        disableForReducedMotion: true,
      });
    } catch {
      // Safe fallback
    }

    onReveal();
  }, [onReveal]);

  const drawFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(280, Math.floor(rect.width));
    const height = Math.max(220, Math.floor(rect.height));

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#FCD144";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(0, 0, 0, 0.06)";
    ctx.lineWidth = 12;
    for (let x = -height; x < width + height; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(0, 0, 0, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(12, 12, width - 24, height - 24);
    ctx.setLineDash([]);

    ctx.fillStyle = "#000000";
    ctx.textAlign = "center";
    ctx.font = "600 11px monospace";
    ctx.fillText("MUMBAI AUTO • PASSENGER DROP", width / 2, height / 2 - 30);

    ctx.font = "700 20px system-ui, -apple-system, sans-serif";
    ctx.fillText("SCRATCH TO REVEAL", width / 2, height / 2 + 2);
    ctx.fillText("YOUR RIDE MESSAGE", width / 2, height / 2 + 26);

    ctx.font = "500 12px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
    ctx.fillText("Swipe your finger across the foil", width / 2, height / 2 + 56);
  }, []);

  useEffect(() => {
    if (isRevealed) {
      hasTriggeredRef.current = true;
      setFoilFaded(true);
      return;
    }
    drawFoil();
  }, [drawFoil, isRevealed]);

  const checkScratchProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || hasTriggeredRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imageData = ctx.getImageData(0, 0, width, height).data;
    let transparentPixels = 0;
    let sampledPixels = 0;

    for (let i = 3; i < imageData.length; i += 64) {
      sampledPixels++;
      if (imageData[i] < 128) {
        transparentPixels++;
      }
    }

    if (sampledPixels > 0 && transparentPixels / sampledPixels >= SCRATCH_THRESHOLD) {
      triggerReveal();
    }
  }, [triggerReveal]);

  const scratchAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || hasTriggeredRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 46;

    const prev = lastPointRef.current;
    ctx.beginPath();
    if (prev) {
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, 23, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || foilFaded) return;

    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      isDrawingRef.current = true;
      lastPointRef.current = null;
      const touch = e.touches[0];
      if (touch) scratchAt(touch.clientX, touch.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (!isDrawingRef.current) return;
      const touch = e.touches[0];
      if (touch) {
        scratchAt(touch.clientX, touch.clientY);
        checkScratchProgress();
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      e.preventDefault();
      isDrawingRef.current = false;
      lastPointRef.current = null;
      checkScratchProgress();
    };

    canvas.addEventListener("touchstart", handleTouchStart, { passive: false });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false });
    canvas.addEventListener("touchend", handleTouchEnd, { passive: false });

    return () => {
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
    };
  }, [foilFaded, scratchAt, checkScratchProgress]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
    checkScratchProgress();
  };

  const handleMouseUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  return (
    <section className="w-full pt-3 pb-1">
      <div className="mb-2.5 flex items-center justify-between px-0.5">
        <span className="font-mono text-[11px] font-medium tracking-wider text-[#FCD144] uppercase">
          Passenger Reveal
        </span>
        <span className="font-mono text-[11px] text-[#A3A3A3]">
          Western Suburbs
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative mx-auto w-full max-w-[420px] min-h-[236px] overflow-hidden rounded-xl border border-[#FCD144] bg-[#0D0D0D]"
      >
        <div className="relative flex min-h-[236px] flex-col justify-between p-5">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-wider text-[#FCD144] uppercase">
              UNLOCKED • {message.tag}
            </p>

            <h1 className="mt-3 font-display text-lg leading-snug font-bold tracking-[-0.02em] text-[#FFFFFF]">
              {message.headline}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
              {message.body}
            </p>
          </div>

          <div className="mt-5 border-t border-[#222222] pt-3">
            <p className="text-[11px] text-[#A3A3A3]">
              Yes, you actually read ads inside an auto.
            </p>
          </div>
        </div>

        <AnimatePresence>
          {!foilFaded && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 z-10"
            >
              <canvas
                ref={canvasRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={{ touchAction: "none" }}
                className="block h-full w-full cursor-crosshair select-none"
                aria-label="Scratch off yellow foil to reveal your ride message"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!foilFaded && (
        <div className="mt-1.5 flex justify-center">
          <button
            type="button"
            onClick={triggerReveal}
            className="min-h-[44px] px-3 py-2 text-xs text-[#A3A3A3] underline underline-offset-4 transition-[color,transform] duration-150 ease-out hover:text-[#FCD144] active:scale-[0.98] active:text-[#FCD144]"
          >
            Bumpy road? Tap to reveal instantly →
          </button>
        </div>
      )}
    </section>
  );
}

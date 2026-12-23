"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import type { LocalizedMessage } from "@/lib/i18n";

interface ScratchRevealCardProps {
  message: LocalizedMessage;
  foilLine1: string;
  foilLine2: string;
  foilHint: string;
  instantFallback: string;
  isRevealed: boolean;
  onReveal: () => void;
}

const SCRATCH_THRESHOLD = 0.13;
const SCRATCH_STROKE_WIDTH = 76;
const SCRATCH_TAP_RADIUS = SCRATCH_STROKE_WIDTH / 2;

export function ScratchRevealCard({
  message,
  foilLine1,
  foilLine2,
  foilHint,
  instantFallback,
  isRevealed,
  onReveal,
}: ScratchRevealCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const hasTriggeredRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const dprRef = useRef(1);
  const lastCanvasSizeRef = useRef<{ w: number; h: number; dpr: number } | null>(
    null
  );
  const [foilFaded, setFoilFaded] = useState(isRevealed);
  const [scratchRatio, setScratchRatio] = useState(0);

  const triggerReveal = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    setScratchRatio(1);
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
    const cssWidth = Math.max(280, Math.round(rect.width));
    const cssHeight = Math.max(210, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    dprRef.current = dpr;

    const backingWidth = Math.round(cssWidth * dpr);
    const backingHeight = Math.round(cssHeight * dpr);

    if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
      canvas.width = backingWidth;
      canvas.height = backingHeight;
    }

    lastCanvasSizeRef.current = { w: cssWidth, h: cssHeight, dpr };

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#FCD144";
    ctx.fillRect(0, 0, cssWidth, cssHeight);

    ctx.strokeStyle = "rgba(0, 0, 0, 0.06)";
    ctx.lineWidth = 12;
    for (let x = -cssHeight; x < cssWidth + cssHeight; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + cssHeight, cssHeight);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(0, 0, 0, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(12, 12, cssWidth - 24, cssHeight - 24);
    ctx.setLineDash([]);

    const computedFont =
      getComputedStyle(container).fontFamily ||
      "system-ui, -apple-system, sans-serif";

    ctx.fillStyle = "#000000";
    ctx.textAlign = "center";
    const maxTextWidth = Math.max(200, cssWidth - 40);

    ctx.font = `700 20px ${computedFont}`;
    ctx.fillText(foilLine1, cssWidth / 2, cssHeight / 2 - 6, maxTextWidth);
    ctx.fillText(foilLine2, cssWidth / 2, cssHeight / 2 + 20, maxTextWidth);

    ctx.font = `500 12px ${computedFont}`;
    ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
    ctx.fillText(foilHint, cssWidth / 2, cssHeight / 2 + 52, maxTextWidth);
  }, [foilLine1, foilLine2, foilHint]);

  useEffect(() => {
    if (isRevealed) {
      hasTriggeredRef.current = true;
      setFoilFaded(true);
      return;
    }

    drawFoil();

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled && !hasTriggeredRef.current) {
          drawFoil();
        }
      });
    }

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      return () => {
        cancelled = true;
      };
    }

    const observer = new ResizeObserver((entries) => {
      if (cancelled || hasTriggeredRef.current) return;
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(280, Math.round(entry.contentRect.width));
      const nextH = Math.max(210, Math.round(entry.contentRect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 3);
      const prev = lastCanvasSizeRef.current;
      if (
        !prev ||
        prev.w !== nextW ||
        prev.h !== nextH ||
        prev.dpr !== nextDpr
      ) {
        drawFoil();
      }
    });

    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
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

    for (let i = 3; i < imageData.length; i += 32) {
      sampledPixels++;
      if (imageData[i] < 128) {
        transparentPixels++;
      }
    }

    const ratio = sampledPixels > 0 ? transparentPixels / sampledPixels : 0;
    setScratchRatio(Math.min(1, ratio / SCRATCH_THRESHOLD));

    if (ratio >= SCRATCH_THRESHOLD) {
      triggerReveal();
    }
  }, [triggerReveal]);

  const scratchAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || hasTriggeredRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dpr = dprRef.current;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = SCRATCH_STROKE_WIDTH;

    const prev = lastPointRef.current;
    ctx.beginPath();
    if (prev) {
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, SCRATCH_TAP_RADIUS, 0, Math.PI * 2);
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
      if (touch) {
        scratchAt(touch.clientX, touch.clientY);
        checkScratchProgress();
      }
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
    canvas.addEventListener("touchcancel", handleTouchEnd, { passive: false });

    return () => {
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
      canvas.removeEventListener("touchcancel", handleTouchEnd);
    };
  }, [foilFaded, scratchAt, checkScratchProgress]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
    checkScratchProgress();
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
    <section className="w-full pt-4 pb-1">
      <div
        ref={containerRef}
        className="relative mx-auto w-full max-w-[420px] min-h-[216px] overflow-hidden rounded-xl border border-[#FCD144]/75 bg-[#121215]"
      >
        <motion.div
          initial={false}
          animate={foilFaded ? { opacity: 1, y: 0 } : { opacity: 0.92, y: 2 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative flex min-h-[216px] flex-col justify-center p-5"
        >
          <p className="font-mono text-[11px] font-medium text-[#FCD144]">
            {message.tag}
          </p>

          <h1 className="mt-2.5 font-display text-lg leading-snug font-bold tracking-[-0.02em] text-[#F4F4F5]">
            {message.headline}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
            {message.body}
          </p>
        </motion.div>

        <AnimatePresence>
          {!foilFaded && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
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
              {/* Subtle Hairline foil sheen cue before scratching */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-120%" }}
                animate={{ x: "220%" }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 2.8,
                  duration: 1.4,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
              />
              {/* Subtle Hairline scratch progress bar along bottom edge */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#0D0D0F]/20">
                <div
                  className="h-full w-full origin-left bg-[#0D0D0F]/75 transition-transform duration-100 ease-out"
                  style={{ transform: `scaleX(${scratchRatio})` }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!foilFaded && (
        <div className="mt-1.5 flex justify-center">
          <button
            type="button"
            onClick={triggerReveal}
            className="min-h-[44px] px-3 py-2 text-xs text-[#A1A1AA] underline underline-offset-4 transition-[color,transform] duration-150 ease-out hover:text-[#FCD144] active:scale-[0.98] active:text-[#FCD144]"
          >
            {instantFallback}
          </button>
        </div>
      )}
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import type { ScoreIdentity, TranslationDict } from "@/lib/i18n";
import { LedCounter } from "@/components/LedCounter";

const ADVANCE_DELAY_MS = 1300;

export function getScoreIdentity(
  score: number,
  identities: TranslationDict["quiz"]["identities"]
): ScoreIdentity {
  if (score <= 1) return identities.low;
  if (score <= 3) return identities.mid;
  return identities.high;
}

interface CommuteMiniGameProps {
  copy: TranslationDict["quiz"];
  answers: Record<string, number>;
  isCompleted: boolean;
  onAnswer: (questionId: string, optionIndex: number) => void;
  onComplete: () => void;
}

export function CommuteMiniGame({
  copy,
  answers,
  isCompleted,
  onAnswer,
  onComplete,
}: CommuteMiniGameProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const hasSentCompleteRef = useRef(false);

  const totalQuestions = copy.questions.length;
  const answeredCount = copy.questions.filter(
    (q) => answers[q.id] !== undefined
  ).length;
  const score = copy.questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const currentQuestion = copy.questions[activeIndex] ?? copy.questions[0];
  const pickedIndex = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;
  const isCurrentLocked = pickedIndex !== undefined;

  useEffect(() => {
    if (!hasStarted || !isCurrentLocked || isCompleted) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (activeIndex >= totalQuestions - 1) {
        if (!hasSentCompleteRef.current) {
          hasSentCompleteRef.current = true;
          sendGAEvent("event", "quiz_complete", { score });
        }
        onComplete();
      } else {
        setActiveIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
      }
    }, ADVANCE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [
    hasStarted,
    isCurrentLocked,
    isCompleted,
    activeIndex,
    totalQuestions,
    score,
    onComplete,
  ]);

  if (isCompleted) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 30 }}
      className="mt-5 w-full overflow-hidden rounded-xl border border-[#2A2A30] bg-[#0D0D0F]"
    >
      {/* Samne yellow hero/band header */}
      <div
        className={`bg-[#FCD144] text-[#0D0D0F] ${
          !hasStarted ? "px-4 pt-5 pb-4 text-center" : "h-3"
        }`}
      >
        {!hasStarted && (
          <>
            <h2 className="font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-[#0D0D0F] sm:text-[26px]">
              {copy.title}
            </h2>
            <p className="mt-1.5 font-mono text-xs font-semibold tracking-wide text-[#0D0D0F]/80">
              {copy.subtitle}
            </p>
          </>
        )}
      </div>

      {/* Auto-rickshaw partition bar & meter housing */}
      <div className="relative px-3 pt-3 pb-4">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 bg-[#FCD144]"
        />
        <div
          aria-hidden="true"
          className="meter-rail absolute inset-x-0 top-7 h-3"
        />

        <div className="meter-body relative rounded-[16px] p-3">
          <div className="flex items-end justify-between rounded-[10px] bg-[#120302] px-3.5 py-2.5 shadow-[inset_0_2px_8px_#000]">
            <LedCounter
              label={copy.scorePrefix}
              value={score}
              total={totalQuestions}
            />
            <LedCounter
              label={copy.questionPrefix}
              value={hasStarted ? activeIndex + 1 : "-"}
              total={totalQuestions}
              align="right"
            />
          </div>

          {!hasStarted ? (
            <div className="pt-4 pb-1 text-center">
              <button
                type="button"
                onClick={() => {
                  if (!hasStarted) {
                    sendGAEvent("event", "quiz_start", {});
                  }
                  setHasStarted(true);
                }}
                className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#FCD144] px-8 py-3.5 font-display text-base font-bold text-[#0D0D0F] transition-[transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#FDE047] hover:shadow-[0_0_16px_rgba(252,209,68,0.28)] active:translate-y-0 active:scale-[0.98]"
              >
                <span>{copy.startBtn}</span>
                <ArrowRight className="h-5 w-5 shrink-0" strokeWidth={2.25} />
              </button>
            </div>
          ) : (
            <div className="px-0.5 pt-3.5 pb-1">
              <div className="mb-3.5">
                {/* Clearly visible progress bar outline & track even at 0/5 */}
                <div className="h-2 w-full overflow-hidden rounded-full border border-[#52525B] bg-[#18181B]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX:
                        totalQuestions > 0 ? answeredCount / totalQuestions : 0,
                    }}
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="h-full w-full origin-left bg-[#FCD144]"
                  />
                </div>
              </div>

          {currentQuestion && (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm leading-snug font-bold text-[#F5F4F0]">
                    <span className="mr-1.5 font-mono text-xs text-[#FCD144]">
                      {activeIndex + 1}.
                    </span>
                    {currentQuestion.question}
                  </h3>
                  {isCurrentLocked && (
                    <span className="shrink-0 font-mono text-[10px] font-medium text-[#FCD144]">
                      {copy.locked}
                    </span>
                  )}
                </div>

                <div className="mt-3.5 space-y-2.5">
                  {currentQuestion.options.map((optLabel, optIdx) => {
                    const isSelected = pickedIndex === optIdx;
                    const isCorrect = optIdx === currentQuestion.correctIndex;

                    let stateStyle =
                      "cursor-pointer border-[#2A2A30] bg-[#0D0D0F] hover:border-[#FCD144] hover:bg-[#18181C] active:border-[#FCD144]";
                    if (isCurrentLocked) {
                      if (isSelected && isCorrect) {
                        stateStyle =
                          "cursor-default border-[#FCD144] bg-[#1D1D22]";
                      } else if (isSelected && !isCorrect) {
                        stateStyle =
                          "cursor-default border-[#A1A1AA] bg-[#18181C]";
                      } else if (isCorrect) {
                        stateStyle =
                          "cursor-default border-[#FCD144]/50 bg-[#0D0D0F]/80 opacity-85";
                      } else {
                        stateStyle =
                          "cursor-default border-[#2A2A30]/60 bg-[#0D0D0F]/60 opacity-55";
                      }
                    }

                    return (
                      <motion.button
                        key={`${currentQuestion.id}-${optIdx}`}
                        type="button"
                        disabled={isCurrentLocked}
                        whileTap={isCurrentLocked ? undefined : { scale: 0.98 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        onClick={() => {
                          if (isCurrentLocked) return;
                          onAnswer(currentQuestion.id, optIdx);
                        }}
                        className={`relative flex min-h-[48px] w-full items-center justify-between overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-[transform,border-color,background-color,opacity] duration-150 ease-out ${stateStyle}`}
                      >
                        <span className="relative z-10 flex items-center gap-2.5 text-sm font-semibold text-[#F5F4F0]">
                          {isCurrentLocked && isCorrect && (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[#FCD144]"
                              strokeWidth={2}
                            />
                          )}
                          {isCurrentLocked && isSelected && !isCorrect && (
                            <XCircle
                              className="h-4 w-4 shrink-0 text-[#A1A1AA]"
                              strokeWidth={2}
                            />
                          )}
                          <span>{optLabel}</span>
                        </span>

                        {!isCurrentLocked && (
                          <span className="relative z-10 font-mono text-[11px] text-[#A1A1AA]">
                            {copy.selectHint}
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {isCurrentLocked && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="mt-3 font-mono text-xs text-[#FCD144]"
                    >
                      {currentQuestion.comment}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      )}
    </div>
  </div>
</motion.section>
  );
}

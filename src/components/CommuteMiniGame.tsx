"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { ScoreIdentity, TranslationDict } from "@/lib/i18n";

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
  onAnswer: (questionId: string, optionIndex: number) => void;
}

export function CommuteMiniGame({
  copy,
  answers,
  onAnswer,
}: CommuteMiniGameProps) {
  const answeredCount = copy.questions.filter(
    (q) => answers[q.id] !== undefined
  ).length;
  const totalQuestions = copy.questions.length;
  const score = copy.questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 30 }}
      className="mt-6 w-full border-y border-[#2A2A30] bg-[#151518]/65 px-3 py-5"
    >
      <div className="mb-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium text-[#FCD144]">
            {copy.badge}
          </span>
          <span className="font-mono text-[11px] text-[#A1A1AA] tabular-nums">
            {answeredCount}/{totalQuestions} • {copy.scorePrefix} {score}/
            {totalQuestions}
          </span>
        </div>

        <h2 className="mt-1.5 font-display text-xl font-bold tracking-[-0.02em] text-[#F5F4F0]">
          {copy.title}
        </h2>
        <p className="mt-0.5 text-xs text-[#A1A1AA]">{copy.subtitle}</p>

        {/* GPU-composited progress hairline */}
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#2A2A30]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{
              scaleX: totalQuestions > 0 ? answeredCount / totalQuestions : 0,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="h-full w-full origin-left bg-[#FCD144]"
          />
        </div>
      </div>

      <div className="divide-y divide-[#2A2A30]">
        {copy.questions.map((q, qIdx) => {
          const pickedIndex = answers[q.id];
          const isLocked = pickedIndex !== undefined;

          return (
            <div key={q.id} className="py-4 first:pt-2 last:pb-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-sm leading-snug font-bold text-[#F5F4F0]">
                  <span className="mr-1.5 font-mono text-xs text-[#FCD144]">
                    {qIdx + 1}.
                  </span>
                  {q.question}
                </h3>
                {isLocked && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="shrink-0 font-mono text-[10px] font-medium text-[#FCD144]"
                  >
                    {copy.locked}
                  </motion.span>
                )}
              </div>

              <div className="mt-2.5 space-y-2">
                {q.options.map((optLabel, optIdx) => {
                  const isSelected = pickedIndex === optIdx;
                  const isCorrect = optIdx === q.correctIndex;

                  let stateStyle =
                    "cursor-pointer border-[#2A2A30] bg-[#0D0D0F] hover:border-[#FCD144]/70 hover:bg-[#18181C] active:border-[#FCD144]";
                  if (isLocked) {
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
                      key={`${q.id}-${optIdx}`}
                      type="button"
                      disabled={isLocked}
                      whileTap={isLocked ? undefined : { scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      onClick={() => {
                        if (isLocked) return;
                        onAnswer(q.id, optIdx);
                      }}
                      className={`relative flex min-h-[44px] w-full items-center justify-between overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-[transform,border-color,background-color,opacity] duration-150 ease-out ${stateStyle}`}
                    >
                      <span className="relative z-10 flex items-center gap-2 text-sm font-medium text-[#F5F4F0]">
                        {isLocked && isCorrect && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#FCD144]"
                            strokeWidth={2}
                          />
                        )}
                        {isLocked && isSelected && !isCorrect && (
                          <XCircle
                            className="h-4 w-4 shrink-0 text-[#A1A1AA]"
                            strokeWidth={2}
                          />
                        )}
                        <span>{optLabel}</span>
                      </span>

                      {!isLocked && (
                        <span className="relative z-10 font-mono text-[11px] text-[#A1A1AA]">
                          {copy.selectHint}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {isLocked && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="mt-2 font-mono text-xs text-[#FCD144]"
                  >
                    {q.comment}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}

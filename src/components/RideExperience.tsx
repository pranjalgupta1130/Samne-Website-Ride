"use client";

import { useCallback, useEffect, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { MotionConfig } from "motion/react";
import { TRANSLATIONS, type Lang } from "@/lib/i18n";
import { formatIstTimestamp, logScanEvent } from "@/lib/telemetry";
import { HeaderBar } from "@/components/HeaderBar";
import { ScratchRevealCard } from "@/components/ScratchRevealCard";
import {
  CommuteMiniGame,
  getScoreIdentity,
} from "@/components/CommuteMiniGame";
import { RideReceiptCard } from "@/components/RideReceiptCard";
import { SpotifyThemeCard } from "@/components/SpotifyThemeCard";
import { MadeByNote } from "@/components/MadeByNote";
import { BrandPitchSection } from "@/components/BrandPitchSection";
import { TrustAndProof } from "@/components/TrustAndProof";

interface RideExperienceProps {
  autoId: string | null;
  zone: string | null;
  corridorLabel: string;
  initialMessageIndex: number;
  showScratchCard?: boolean;
  quizTitleOverride?: string;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Hi there, I’m interested in exploring a campaign with Samne. My company is [_ _ _], and I’d love to understand whether the format could be a good fit for our brand. Could you share more details?";

const FLOATING_WHATSAPP_URL = `https://wa.me/917506698348?text=${encodeURIComponent(
  DEFAULT_WHATSAPP_MESSAGE
)}`;

export function RideExperience({
  autoId,
  zone,
  initialMessageIndex,
  showScratchCard = true,
  quizTitleOverride,
}: RideExperienceProps) {
  const [lang, setLang] = useState<Lang>("en");
  const t = TRANSLATIONS[lang];

  const [isRevealed, setIsRevealed] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [istTimestamp, setIstTimestamp] = useState<string>("");

  useEffect(() => {
    void logScanEvent({ auto_id: autoId, zone });
    setIstTimestamp(formatIstTimestamp());
  }, [autoId, zone]);

  const currentMessage =
    t.scratch.messages[initialMessageIndex % t.scratch.messages.length] ??
    t.scratch.messages[0];

  const handleCompleteQuiz = useCallback(() => {
    setQuizCompleted(true);
  }, []);

  const quizScore = t.quiz.questions.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const scoreIdentity = getScoreIdentity(quizScore, t.quiz.identities);

  const quizCopy = quizTitleOverride
    ? { ...t.quiz, title: quizTitleOverride }
    : t.quiz;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#0D0D0F] text-[#F5F4F0]">
        <HeaderBar lang={lang} onChangeLang={setLang} />

        <main className="mx-auto w-full max-w-[430px] px-4">
          {/* Step 1: Interactive Scratch-to-Reveal */}
          {showScratchCard && (
            <ScratchRevealCard
              message={currentMessage}
              foilLine1={t.scratch.foilLine1}
              foilLine2={t.scratch.foilLine2}
              foilHint={t.scratch.foilHint}
              instantFallback={t.scratch.instantFallback}
              isRevealed={isRevealed}
              onReveal={() => {
                if (!isRevealed) {
                  sendGAEvent("event", "reveal", {});
                }
                setIsRevealed(true);
              }}
            />
          )}

          {/* Step 2: Compact Single-Box 5-Question Quiz -> Shareable Score Card */}
          <CommuteMiniGame
            copy={quizCopy}
            answers={quizAnswers}
            isCompleted={quizCompleted}
            onAnswer={(questionId, optionIndex) => {
              setQuizAnswers((prev) => {
                if (prev[questionId] !== undefined) return prev;
                return { ...prev, [questionId]: optionIndex };
              });
              if (!istTimestamp) setIstTimestamp(formatIstTimestamp());
            }}
            onComplete={handleCompleteQuiz}
          />

          {quizCompleted && (
            <RideReceiptCard
              copy={t.scoreCard}
              istTimestamp={istTimestamp || formatIstTimestamp()}
              message={currentMessage}
              score={quizScore}
              totalQuestions={t.quiz.questions.length}
              identity={scoreIdentity}
              showRevealedMessage={showScratchCard}
              shareUrl="https://mumbai.samne.in/quiz"
            />
          )}

          <SpotifyThemeCard />

          <MadeByNote copy={t.madeBy} />

          {/* Brands / Captive Network & Media Kit */}
          <BrandPitchSection autoId={autoId} zone={zone} copy={t.brands} />

          {/* Clean Footer */}
          <TrustAndProof copy={t.proof} />
        </main>

        {/* Floating Bottom-Right Official WhatsApp Icon Button */}
        <a
          href={FLOATING_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sendGAEvent("event", "whatsapp_click", {})}
          aria-label="Chat with Samne on WhatsApp"
          className="fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] p-3 text-[#FFFFFF] shadow-lg shadow-black/30 transition-[transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-[#20BD5A] hover:shadow-xl hover:shadow-black/40 active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCD144]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.37c0-4.54 3.69-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.23-8.22 8.23z"
            />
            <path d="M16.57 14.35c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.47c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.17-.48-.29z" />
          </svg>
        </a>
      </div>
    </MotionConfig>
  );
}

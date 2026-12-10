"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Check, MessageSquareQuote, Send } from "lucide-react";
import { TRANSLATIONS, type Lang } from "@/lib/i18n";
import { isAppropriateNote, sanitizeRiderNote } from "@/lib/moderation";
import { formatIstTimestamp, logScanEvent } from "@/lib/telemetry";
import { HeaderBar } from "@/components/HeaderBar";
import { ScratchRevealCard } from "@/components/ScratchRevealCard";
import {
  CommuteMiniGame,
  getScoreIdentity,
} from "@/components/CommuteMiniGame";
import { RideReceiptCard } from "@/components/RideReceiptCard";
import { BrandPitchSection } from "@/components/BrandPitchSection";
import { TrustAndProof } from "@/components/TrustAndProof";

interface RideExperienceProps {
  autoId: string | null;
  zone: string | null;
  corridorLabel: string;
  initialMessageIndex: number;
}

const FLOATING_WHATSAPP_URL =
  "https://wa.me/917506698348?text=Hi%2C%20I%20would%20like%20to%20connect%20with%20you";

const QUICK_CHIPS = [
  "Have a smooth ride!",
  "Grab a cutting chai after",
  "You're right on time",
];

const FALLBACK_PREVIOUS_NOTE =
  "Hope your driver takes the breezy lane and your chai is waiting.";

export function RideExperience({
  autoId,
  zone,
  corridorLabel,
  initialMessageIndex,
}: RideExperienceProps) {
  const [lang, setLang] = useState<Lang>("en");
  const t = TRANSLATIONS[lang];

  const [isRevealed, setIsRevealed] = useState(false);
  const [showPrevNote, setShowPrevNote] = useState(false);
  const [prevNote, setPrevNote] = useState<string | null>(null);
  const [prevNoteSource, setPrevNoteSource] = useState<"live" | "fallback">(
    "fallback"
  );
  const [loadingPrevNote, setLoadingPrevNote] = useState(false);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const [noteInput, setNoteInput] = useState("");
  const [savedRiderNote, setSavedRiderNote] = useState<string | null>(null);
  const [savingNote, setSavingNote] = useState(false);
  const [noteFeedback, setNoteFeedback] = useState<string | null>(null);

  const [istTimestamp, setIstTimestamp] = useState<string>("");

  useEffect(() => {
    void logScanEvent({ auto_id: autoId, zone });
    setIstTimestamp(formatIstTimestamp());
  }, [autoId, zone]);

  const currentMessage =
    t.scratch.messages[initialMessageIndex % t.scratch.messages.length] ??
    t.scratch.messages[0];

  const handleTogglePreviousNote = async () => {
    if (showPrevNote) {
      setShowPrevNote(false);
      return;
    }
    setShowPrevNote(true);
    if (prevNote) return;

    setLoadingPrevNote(true);
    try {
      const res = await fetch("/api/note", {
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        source?: "live" | "fallback";
        note?: string;
      };
      if (res.ok && data.ok && typeof data.note === "string" && data.note.trim()) {
        setPrevNote(data.note);
        setPrevNoteSource(data.source === "live" ? "live" : "fallback");
      } else {
        setPrevNote(t.relay.fallbackNote);
        setPrevNoteSource("fallback");
      }
    } catch {
      setPrevNote(t.relay.fallbackNote);
      setPrevNoteSource("fallback");
    } finally {
      setLoadingPrevNote(false);
    }
  };

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = sanitizeRiderNote(noteInput);
    if (!trimmed || savingNote) return;

    if (trimmed.length < 2) {
      setNoteFeedback(t.relay.invalidFeedback);
      return;
    }

    if (!isAppropriateNote(trimmed)) {
      setNoteFeedback(t.relay.moderatedFeedback);
      return;
    }

    setSavingNote(true);
    setNoteFeedback(null);

    try {
      const res = await fetch("/api/note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: trimmed }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        accepted?: boolean;
        note?: string;
        error?: string;
      };
      if (res.status === 422 || data.accepted === false) {
        setNoteFeedback(t.relay.moderatedFeedback);
      } else if (!res.ok || !data.ok || !data.note) {
        setNoteFeedback(data.error ?? t.relay.invalidFeedback);
      } else {
        setSavedRiderNote(data.note);
        setNoteInput("");
        setNoteFeedback(t.relay.savedFeedback);
      }
    } catch {
      setSavedRiderNote(trimmed.slice(0, 90));
      setNoteInput("");
      setNoteFeedback(t.relay.addedLocalFeedback);
    } finally {
      setSavingNote(false);
    }
  };

  const allQuestionsAnswered = t.quiz.questions.every(
    (q) => quizAnswers[q.id] !== undefined
  );
  const quizScore = t.quiz.questions.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const scoreIdentity = getScoreIdentity(quizScore, t.quiz.identities);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#0D0D0F] text-[#F5F4F0]">
        <HeaderBar
          lang={lang}
          onChangeLang={setLang}
          contactLabel={t.header.contactUs}
        />

        <main className="mx-auto w-full max-w-[430px] px-4">
          {/* Step 1: Interactive Scratch-to-Reveal */}
          <ScratchRevealCard
            message={currentMessage}
            foilLine1={t.scratch.foilLine1}
            foilLine2={t.scratch.foilLine2}
            foilHint={t.scratch.foilHint}
            instantFallback={t.scratch.instantFallback}
            isRevealed={isRevealed}
            onReveal={() => setIsRevealed(true)}
          />

          {/* Step 2: Read Previous Rider's Message */}
          <div className="mt-3">
            <button
              type="button"
              onClick={handleTogglePreviousNote}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#26262B] bg-[#121215] px-4 py-2.5 font-mono text-xs font-medium text-[#FCD144] transition-[transform,border-color,background-color] duration-150 ease-out hover:border-[#FCD144] hover:bg-[#18181C] active:scale-[0.98]"
            >
              <MessageSquareQuote className="h-4 w-4" strokeWidth={1.75} />
              <span>{t.relay.readPreviousBtn}</span>
            </button>

            <AnimatePresence>
              {showPrevNote && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="mt-2 rounded-xl border border-[#FCD144]/40 bg-[#121215] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] tracking-wider text-[#FCD144] uppercase">
                      {t.relay.fromEarlierLabel}
                    </p>
                    {!loadingPrevNote && (
                      <span className="font-mono text-[10px] text-[#A1A1AA]">
                        {prevNoteSource === "live"
                          ? t.relay.recentRider
                          : t.relay.sampleNote}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#F4F4F5]">
                    {loadingPrevNote
                      ? t.relay.loadingNote
                      : `“${prevNote ?? t.relay.fallbackNote}”`}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Step 3–5: 5-Question Quiz -> Leave a Note -> Shareable Score Card */}
          <AnimatePresence>
            {isRevealed && (
              <div>
                <CommuteMiniGame
                  copy={t.quiz}
                  answers={quizAnswers}
                  onAnswer={(questionId, optionIndex) => {
                    setQuizAnswers((prev) => {
                      if (prev[questionId] !== undefined) return prev;
                      return { ...prev, [questionId]: optionIndex };
                    });
                    if (!istTimestamp) setIstTimestamp(formatIstTimestamp());
                  }}
                />

                {/* Leave a Message for the Next Rider */}
                <motion.section
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="mt-4 rounded-xl border border-[#26262B] bg-[#121215] p-4"
                >
                  <label
                    htmlFor="next-rider-note"
                    className="block font-display text-sm font-bold text-[#F4F4F5]"
                  >
                    {t.relay.leaveTitle}
                  </label>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {t.relay.leaveHint}
                  </p>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {t.relay.quickChips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setNoteInput(chip)}
                        className="min-h-[36px] rounded-full border border-[#26262B] bg-[#0A0A0B] px-3 py-1.5 text-xs text-[#F4F4F5] transition-[transform,border-color,color] duration-150 ease-out hover:border-[#FCD144] hover:text-[#FCD144] active:scale-[0.98]"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSaveNote} className="mt-3 space-y-2">
                    <input
                      id="next-rider-note"
                      type="text"
                      maxLength={90}
                      value={noteInput}
                      onChange={(e) => setNoteInput(e.target.value)}
                      placeholder={t.relay.inputPlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-[#26262B] bg-[#0A0A0B] px-3 text-sm text-[#F4F4F5] placeholder:text-[#A1A1AA] focus:border-[#FCD144] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={savingNote || !noteInput.trim()}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#FCD144] bg-[#0A0A0B] px-4 text-xs font-bold text-[#FCD144] transition-[transform,background-color,color,border-color] duration-150 ease-out hover:bg-[#FCD144] hover:text-[#0A0A0B] active:scale-[0.98] disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>
                        {savingNote ? t.relay.savingBtn : t.relay.saveBtn}
                      </span>
                    </button>
                  </form>

                  <AnimatePresence>
                    {noteFeedback && (
                      <motion.p
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-[#FCD144]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                        <span>{noteFeedback}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.section>

                {/* Shareable Mumbaikar Score Card (generated once all 5 questions are answered) */}
                {allQuestionsAnswered && (
                  <RideReceiptCard
                    copy={t.scoreCard}
                    istTimestamp={istTimestamp || formatIstTimestamp()}
                    message={currentMessage}
                    score={quizScore}
                    totalQuestions={t.quiz.questions.length}
                    identity={scoreIdentity}
                    riderNote={savedRiderNote}
                  />
                )}
              </div>
            )}
          </AnimatePresence>

          {/* Open Editorial About Samne Section (Before Brands / Media Kit) */}
          <section className="mt-8 w-full border-t border-[#2A2A30] pt-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#F5F4F0]">
                {t.about.heading}
              </h2>
              <a
                href="https://www.linkedin.com/company/samne"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Samne on LinkedIn"
                className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-lg bg-[#0A66C2] text-[#FFFFFF] transition-[transform,filter] duration-150 ease-out hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-95"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              {t.about.body}
            </p>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#2A2A30] bg-[#0D0D0F]">
              <div className="relative aspect-[4/3] w-full bg-[#0D0D0F]">
                <Image
                  src="/images/samne-auto-driver.jpg"
                  alt="In-auto backlit display inside a Mumbai auto-rickshaw"
                  fill
                  sizes="(max-width: 430px) 92vw, 400px"
                  className="object-contain"
                />
              </div>
            </div>
          </section>

          {/* Brands / Media Kit */}
          <BrandPitchSection autoId={autoId} zone={zone} copy={t.brands} />

          {/* Proof, How It Works & Clean Footer */}
          <TrustAndProof copy={t.proof} />
        </main>

        {/* Floating Bottom-Right Official WhatsApp Icon Button */}
        <a
          href={FLOATING_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-[#FFFFFF] shadow-lg transition-[transform,box-shadow,filter] duration-150 ease-out hover:-translate-y-0.5 hover:scale-105 hover:brightness-110 hover:shadow-xl active:translate-y-0 active:scale-95"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39.01.56.01.18 0 .42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.02.97.3.15.49.22.56.34.07.12.07.71-.17 1.39z" />
          </svg>
        </a>
      </div>
    </MotionConfig>
  );
}

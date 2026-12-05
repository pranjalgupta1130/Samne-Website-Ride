"use client";

import { motion } from "motion/react";
import { Radio, CheckCircle2 } from "lucide-react";

export interface PollOption {
  id: string;
  label: string;
  baseVotes: number;
}

const ROUTE_OPTIONS: PollOption[] = [
  { id: "sv-road", label: "SV Road", baseVotes: 38 },
  { id: "linking-road", label: "Linking Road", baseVotes: 34 },
  { id: "weh-junction", label: "WEH Junction", baseVotes: 28 },
];

const ENERGY_OPTIONS: PollOption[] = [
  { id: "locking-in", label: "Locking in", baseVotes: 31 },
  { id: "window-breeze", label: "Window breeze mode", baseVotes: 42 },
  { id: "surviving-traffic", label: "Just surviving traffic", baseVotes: 27 },
];

export function computePollPercentages(
  options: PollOption[],
  selectedLabel: string | null
): Record<string, number> {
  const counts = options.map((opt) =>
    selectedLabel === opt.label ? opt.baseVotes + 1 : opt.baseVotes
  );
  const total = counts.reduce((sum, val) => sum + val, 0);

  if (total <= 0 || options.length === 0) {
    return Object.fromEntries(options.map((opt) => [opt.label, 0]));
  }

  const rawPercents = counts.map((count) => Math.floor((count / total) * 100));
  const remainder = 100 - rawPercents.reduce((sum, val) => sum + val, 0);

  // Distribute remainder deterministically to the largest-fraction / selected option
  const targetIdx =
    selectedLabel !== null
      ? Math.max(
          0,
          options.findIndex((opt) => opt.label === selectedLabel)
        )
      : 0;
  rawPercents[targetIdx] = (rawPercents[targetIdx] ?? 0) + remainder;

  return Object.fromEntries(
    options.map((opt, idx) => [opt.label, rawPercents[idx] ?? 0])
  );
}

interface PollBlockProps {
  question: string;
  options: PollOption[];
  selected: string | null;
  onSelect: (label: string) => void;
}

function PollBlock({ question, options, selected, onSelect }: PollBlockProps) {
  const percentages = computePollPercentages(options, selected);
  const isLocked = selected !== null;

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-bold tracking-[-0.02em] text-[#FFFFFF]">
          {question}
        </h2>
        {isLocked && (
          <span className="shrink-0 font-mono text-[10px] font-medium text-[#FCD144]">
            Locked
          </span>
        )}
      </div>

      <div className="mt-3 space-y-2">
        {options.map((option) => {
          const isSelected = selected === option.label;
          const displayPercent = percentages[option.label] ?? 0;

          return (
            <motion.button
              key={option.id}
              type="button"
              disabled={isLocked}
              whileTap={isLocked ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onClick={() => {
                if (isLocked) return;
                onSelect(option.label);
              }}
              className={`relative flex min-h-[48px] w-full items-center justify-between overflow-hidden rounded-xl border px-4 py-3 text-left transition-[transform,border-color,background-color,opacity] duration-150 ease-out ${
                isSelected
                  ? "cursor-default border-[#FCD144] bg-[#141414]"
                  : isLocked
                    ? "cursor-default border-[#222222]/70 bg-[#000000]/80 opacity-65"
                    : "cursor-pointer border-[#222222] bg-[#000000] hover:border-[#FCD144]/70 hover:bg-[#121212] active:border-[#FCD144]"
              }`}
            >
              {selected && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: displayPercent / 100 }}
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  className={`pointer-events-none absolute inset-y-0 left-0 w-full origin-left ${
                    isSelected ? "bg-[#FCD144]/20" : "bg-[#FFFFFF]/5"
                  }`}
                />
              )}

              <span className="relative z-10 flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
                {isSelected && (
                  <CheckCircle2
                    className="h-4 w-4 text-[#FCD144]"
                    strokeWidth={2}
                  />
                )}
                {option.label}
              </span>

              {selected ? (
                <span
                  className={`relative z-10 font-mono text-xs font-bold tabular-nums ${
                    isSelected ? "text-[#FCD144]" : "text-[#A3A3A3]"
                  }`}
                >
                  {displayPercent}%
                </span>
              ) : (
                <span className="relative z-10 font-mono text-[11px] text-[#A3A3A3]">
                  Select
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

interface CommuteMiniGameProps {
  selectedVote: string | null;
  selectedEnergy: string | null;
  onVote: (optionLabel: string) => void;
  onEnergyVote: (optionLabel: string) => void;
}

export function CommuteMiniGame({
  selectedVote,
  selectedEnergy,
  onVote,
  onEnergyVote,
}: CommuteMiniGameProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="mt-4 w-full space-y-5 rounded-xl border border-[#222222] bg-[#0D0D0D] p-4"
    >
      <div className="flex items-center justify-between border-b border-[#222222] pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#FCD144]">
          <Radio className="h-3.5 w-3.5" strokeWidth={1.75} />
          Mumbai commute poll
        </span>
      </div>

      <PollBlock
        question="Which stretch tests your patience most today?"
        options={ROUTE_OPTIONS}
        selected={selectedVote}
        onSelect={onVote}
      />

      <div className="border-t border-[#222222] pt-4">
        <PollBlock
          question="Current backseat energy?"
          options={ENERGY_OPTIONS}
          selected={selectedEnergy}
          onSelect={onEnergyVote}
        />
      </div>
    </motion.section>
  );
}

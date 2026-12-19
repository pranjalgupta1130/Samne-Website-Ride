import type { Metadata } from "next";
import { getInitialMessageIndex } from "@/lib/messages";
import { parseRideParams } from "@/lib/telemetry";
import { RideExperience } from "@/components/RideExperience";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

interface MumbaiPageProps {
  searchParams: Promise<{
    auto?: string | string[];
    zone?: string | string[];
  }>;
}

export default async function MumbaiPage({ searchParams }: MumbaiPageProps) {
  const params = await searchParams;
  const { autoId, zone, corridorLabel } = parseRideParams(
    params.auto,
    params.zone
  );
  const initialMessageIndex = getInitialMessageIndex(autoId ?? undefined);

  return (
    <RideExperience
      autoId={autoId}
      zone={zone}
      corridorLabel={corridorLabel}
      initialMessageIndex={initialMessageIndex}
      showScratchCard={false}
      quizTitleOverride="The Mumbaikar Quiz powered by Samne presents"
    />
  );
}

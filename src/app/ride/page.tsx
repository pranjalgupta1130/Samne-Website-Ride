import { getInitialMessageIndex } from "@/lib/messages";
import { parseRideParams } from "@/lib/telemetry";
import { RideExperience } from "@/components/RideExperience";

interface RidePageProps {
  searchParams: Promise<{
    auto?: string | string[];
    zone?: string | string[];
  }>;
}

export default async function RidePage({ searchParams }: RidePageProps) {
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
    />
  );
}

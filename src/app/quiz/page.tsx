import { parseRideParams } from "@/lib/telemetry";
import { QuizExperience } from "@/components/QuizExperience";

interface QuizPageProps {
  searchParams: Promise<{
    auto?: string | string[];
    zone?: string | string[];
  }>;
}

export default async function QuizPage({ searchParams }: QuizPageProps) {
  const params = await searchParams;
  const { autoId, zone } = parseRideParams(params.auto, params.zone);

  return <QuizExperience autoId={autoId} zone={zone} />;
}

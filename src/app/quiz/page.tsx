import type { Metadata } from "next";
import { parseRideParams } from "@/lib/telemetry";
import { QuizExperience } from "@/components/QuizExperience";

const QUIZ_TITLE = "The Mumbaikar Quiz • Powered by Samne";
const QUIZ_DESCRIPTION =
  "5 quick questions, 30 seconds. Find out how Mumbai runs through your veins.";

export const metadata: Metadata = {
  title: QUIZ_TITLE,
  description: QUIZ_DESCRIPTION,
  openGraph: {
    title: QUIZ_TITLE,
    description: QUIZ_DESCRIPTION,
    url: "https://mumbai.samne.in/quiz",
    images: [
      {
        url: "/images/samne-cabin-night.jpg",
        width: 544,
        height: 544,
        alt: "The Mumbaikar Quiz powered by Samne",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: QUIZ_TITLE,
    description: QUIZ_DESCRIPTION,
    images: ["/images/samne-cabin-night.jpg"],
  },
};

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

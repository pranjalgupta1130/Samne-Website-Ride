import { redirect } from "next/navigation";

interface HomePageProps {
  searchParams: Promise<{
    auto?: string | string[];
    zone?: string | string[];
  }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const query = new URLSearchParams();

  const auto = Array.isArray(params.auto) ? params.auto[0] : params.auto;
  const zone = Array.isArray(params.zone) ? params.zone[0] : params.zone;

  if (auto) query.set("auto", auto);
  if (zone) query.set("zone", zone);

  const qs = query.toString();
  redirect(qs ? `/ride?${qs}` : "/ride");
}

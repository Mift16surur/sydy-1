import { fetchLandingData } from "@/lib/api";
import { LandingClient } from "@/components/landing/LandingClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await fetchLandingData();
  return <LandingClient data={data} />;
}

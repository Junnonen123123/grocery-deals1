import { DealsPageClient } from "@/components/deals-page-client";
import { getDeals } from "@/lib/fetchDeals";

export async function DealsPage() {
  const deals = await getDeals();

  return <DealsPageClient deals={deals} />;
}
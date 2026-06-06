import { NextResponse } from "next/server";
import { coinGeckoService } from "@/infrastructure/market/services/coingecko.service";
import { createApiResponse, createApiError } from "@/application/shared/api.types";

export const revalidate = 60;

export async function GET() {
  try {
    // Fetch top 250 coins once then derive gainers + losers in memory
    const coins = await coinGeckoService.getTopCoins(1, 250);
    const gainers = await coinGeckoService.getTopGainers(coins, 10);
    const losers = await coinGeckoService.getTopLosers(coins, 10);

    return NextResponse.json(
      createApiResponse({ gainers, losers }),
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch gainers/losers";
    return NextResponse.json(createApiError(message), { status: 500 });
  }
}

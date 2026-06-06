import { NextResponse } from "next/server";
import { coinGeckoService } from "@/infrastructure/market/services/coingecko.service";
import { createApiResponse, createApiError } from "@/application/shared/api.types";

export const revalidate = 30;

export async function GET() {
  try {
    const stats = await coinGeckoService.getGlobalStats();
    return NextResponse.json(createApiResponse(stats), {
      headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch market overview";
    return NextResponse.json(createApiError(message), { status: 500 });
  }
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { coinGeckoService } from "@/infrastructure/market/services/coingecko.service";
import { createApiResponse, createApiError } from "@/application/shared/api.types";

export const revalidate = 60;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const page = Math.max(1, Number(searchParams.get("page") ?? 1));
    const perPage = Math.min(250, Math.max(10, Number(searchParams.get("per_page") ?? 100)));

    const coins = await coinGeckoService.getTopCoins(page, perPage);
    return NextResponse.json(createApiResponse(coins), {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch coins";
    return NextResponse.json(createApiError(message), { status: 500 });
  }
}

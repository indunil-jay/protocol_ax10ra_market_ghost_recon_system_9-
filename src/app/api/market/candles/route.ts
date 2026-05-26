import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { binanceService } from "@/infrastructure/market/services/binance.service";
import { createApiResponse, createApiError } from "@/application/shared/api.types";
import { CANDLE_LIMIT } from "@/infrastructure/config/constants";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const symbol = (searchParams.get("symbol") ?? "BTCUSDT").toUpperCase();
    const interval = searchParams.get("interval") ?? "1h";
    const limit = Math.min(CANDLE_LIMIT, Math.max(10, Number(searchParams.get("limit") ?? 200)));

    const candles = await binanceService.getCandles(symbol, interval, limit);
    return NextResponse.json(createApiResponse(candles), {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch candles";
    return NextResponse.json(createApiError(message), { status: 500 });
  }
}

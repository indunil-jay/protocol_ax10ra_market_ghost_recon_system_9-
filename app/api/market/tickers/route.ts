import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { binanceService } from "@/infrastructure/market/services/binance.service";
import { createApiResponse, createApiError } from "@/application/shared/api.types";

// Never cache — this endpoint exists purely for live price polling
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const symbolsParam = searchParams.get("symbols") ?? "";
    const symbols = symbolsParam.split(",").map((s) => s.trim()).filter(Boolean);

    if (!symbols.length) {
      return NextResponse.json(createApiError("No symbols provided"), { status: 400 });
    }

    const tickers = await binanceService.getMultipleTickers(symbols);
    return NextResponse.json(createApiResponse(tickers), {
      headers: {
        "Cache-Control": "no-store",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch tickers";
    return NextResponse.json(createApiError(message), { status: 500 });
  }
}

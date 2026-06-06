import { NextResponse } from "next/server";
import { fearGreedService } from "@/infrastructure/market/services/fear-greed.service";
import { createApiResponse, createApiError } from "@/application/shared/api.types";

export const revalidate = 3600;

export async function GET() {
  try {
    const data = await fearGreedService.getCurrent();
    return NextResponse.json(createApiResponse(data), {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch Fear & Greed index";
    return NextResponse.json(createApiError(message), { status: 500 });
  }
}

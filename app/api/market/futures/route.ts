import { NextResponse } from "next/server";
import { futuresService } from "@/infrastructure/market/services/futures.service";
import { createApiResponse, createApiError } from "@/application/shared/api.types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const futures = await futuresService.getCombined();
    return NextResponse.json(createApiResponse(futures), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch futures";
    return NextResponse.json(createApiError(message), { status: 500 });
  }
}

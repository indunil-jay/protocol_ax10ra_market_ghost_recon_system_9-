"use client";

import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/application/shared/api.types";
import type { Candle } from "@/domain/market/market.types";

async function fetchCandles(symbol: string, interval: string, limit = 300): Promise<Candle[]> {
  const res = await fetch(
    `/api/market/candles?symbol=${symbol}&interval=${interval}&limit=${limit}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch candles");
  const json: ApiResponse<Candle[]> = await res.json();
  return json.data;
}

export function useCandles(symbol: string, interval: string) {
  return useQuery<Candle[]>({
    queryKey: ["candles", symbol, interval],
    queryFn: () => fetchCandles(symbol, interval),
    staleTime: 5_000,
    refetchInterval: 5_000,
    refetchIntervalInBackground: false,
  });
}

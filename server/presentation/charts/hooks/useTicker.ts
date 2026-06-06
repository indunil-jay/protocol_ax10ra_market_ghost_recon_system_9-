"use client";

import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/application/shared/api.types";
import type { Ticker } from "@/domain/market/market.types";

async function fetchTicker(symbol: string): Promise<Ticker> {
  const res = await fetch(`/api/market/tickers?symbols=${symbol}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch ticker");
  const json: ApiResponse<Ticker[]> = await res.json();
  return json.data[0];
}

export function useTicker(symbol: string) {
  return useQuery<Ticker>({
    queryKey: ["ticker", symbol],
    queryFn: () => fetchTicker(symbol),
    staleTime: 2_000,
    refetchInterval: 3_000,
    refetchIntervalInBackground: false,
  });
}

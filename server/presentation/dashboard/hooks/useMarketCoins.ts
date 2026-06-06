"use client";

import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/application/shared/api.types";
import type { CoinSummary } from "@/domain/market/market.types";

async function fetchCoins(page = 1, perPage = 100): Promise<CoinSummary[]> {
  const res = await fetch(`/api/market/coins?page=${page}&per_page=${perPage}`);
  if (!res.ok) throw new Error("Failed to fetch market coins");
  const json: ApiResponse<CoinSummary[]> = await res.json();
  return json.data;
}

export function useMarketCoins(page = 1, perPage = 100) {
  return useQuery<CoinSummary[]>({
    queryKey: ["market-coins", page, perPage],
    queryFn: () => fetchCoins(page, perPage),
    staleTime: 30_000,
    refetchInterval: 30_000,
  });
}

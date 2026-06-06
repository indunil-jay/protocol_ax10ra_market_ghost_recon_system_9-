"use client";

import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/application/shared/api.types";
import type { GlobalMarketStats } from "@/domain/market/market.types";

async function fetchMarketOverview(): Promise<GlobalMarketStats> {
  const res = await fetch("/api/market/overview");
  if (!res.ok) throw new Error("Failed to fetch market overview");
  const json: ApiResponse<GlobalMarketStats> = await res.json();
  return json.data;
}

export function useMarketOverview() {
  return useQuery<GlobalMarketStats>({
    queryKey: ["market-overview"],
    queryFn: fetchMarketOverview,
    staleTime: 30_000,
    refetchInterval: 30_000,
  });
}

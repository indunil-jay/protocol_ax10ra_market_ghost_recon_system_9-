"use client";

import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/application/shared/api.types";
import type { CoinSummary } from "@/domain/market/market.types";

interface MoversData {
  gainers: CoinSummary[];
  losers: CoinSummary[];
}

async function fetchTopMovers(): Promise<MoversData> {
  const res = await fetch("/api/market/gainers-losers");
  if (!res.ok) throw new Error("Failed to fetch top movers");
  const json: ApiResponse<MoversData> = await res.json();
  return json.data;
}

export function useTopMovers() {
  return useQuery<MoversData>({
    queryKey: ["top-movers"],
    queryFn: fetchTopMovers,
    staleTime: 60_000,
    refetchInterval: 60_000,
  });
}

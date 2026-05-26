"use client";

import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/application/shared/api.types";
import type { FearGreedData } from "@/domain/market/market.types";

async function fetchFearGreed(): Promise<FearGreedData> {
  const res = await fetch("/api/market/fear-greed");
  if (!res.ok) throw new Error("Failed to fetch Fear & Greed index");
  const json: ApiResponse<FearGreedData> = await res.json();
  return json.data;
}

export function useFearGreed() {
  return useQuery<FearGreedData>({
    queryKey: ["fear-greed"],
    queryFn: fetchFearGreed,
    staleTime: 3_600_000,
    refetchInterval: 3_600_000,
  });
}

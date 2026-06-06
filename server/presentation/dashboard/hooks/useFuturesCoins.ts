"use client";

import { useState, useEffect, useRef } from "react";
import type { ApiResponse } from "@/application/shared/api.types";
import type { FuturesCoin } from "@/domain/market/market.types";

export function useFuturesCoins(intervalMs = 5000) {
  const [data, setData] = useState<FuturesCoin[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const latestRef = useRef<FuturesCoin[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function poll() {
      if (cancelled) return;
      try {
        const res = await fetch("/api/market/futures", { cache: "no-store" });
        if (!res.ok || cancelled) return;
        const json: ApiResponse<FuturesCoin[]> = await res.json();
        if (!cancelled) {
          latestRef.current = json.data;
          setData(json.data);
          setIsLoading(false);
        }
      } catch {
        // retry next interval
      }
    }

    poll();
    const id = setInterval(poll, intervalMs);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [intervalMs]);

  return { data, isLoading };
}

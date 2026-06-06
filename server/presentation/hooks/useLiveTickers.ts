"use client";

import { useEffect, useRef } from "react";
import { useMarketStore } from "@/presentation/store/market.store";
import type { ApiResponse } from "@/application/shared/api.types";
import type { Ticker } from "@/domain/market/market.types";

/**
 * Polls /api/market/tickers every `intervalMs` ms (default 3 s) and writes
 * results directly into the Zustand market store.
 *
 * This is the reliable fallback for environments where the Binance WebSocket
 * (wss://stream.binance.com) is firewalled on the client. The server-side
 * route calls Binance REST and has no firewall constraints.
 */
export function useLiveTickers(symbols: string[], intervalMs = 3000) {
  const setTicker = useMarketStore((s) => s.setTicker);
  // keep a stable ref so the interval closure always sees current symbols
  const symbolsRef = useRef<string[]>(symbols);
  symbolsRef.current = symbols;

  const symbolsKey = symbols.join(",");

  useEffect(() => {
    if (!symbolsRef.current.length) return;

    let cancelled = false;

    async function poll() {
      if (cancelled || !symbolsRef.current.length) return;
      try {
        const res = await fetch(
          `/api/market/tickers?symbols=${symbolsRef.current.join(",")}`,
          { cache: "no-store" }
        );
        if (!res.ok || cancelled) return;
        const json: ApiResponse<Ticker[]> = await res.json();
        if (!cancelled) json.data.forEach((t) => setTicker(t));
      } catch {
        // network error — will retry next tick
      }
    }

    poll(); // fire immediately on mount / symbol change
    const id = setInterval(poll, intervalMs);

    return () => {
      cancelled = true;
      clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbolsKey, intervalMs]);
}

"use client";

import { useEffect, useRef, useCallback } from "react";
import { getBinanceWsService } from "@/infrastructure/market/websocket/binance-ws.service";
import { useMarketStore } from "@/presentation/store/market.store";
import type { Ticker } from "@/domain/market/market.types";

/**
 * Subscribes to Binance 24hr ticker streams and writes updates into
 * the Zustand market store. Components read from
 * `useMarketStore(s => s.tickers[symbol])` for live prices.
 *
 * Re-subscribes automatically when symbols change, when the component
 * remounts, and when the window regains focus after being hidden.
 */
export function useBinanceTicker(symbols: string[]) {
  const setTicker = useMarketStore((s) => s.setTicker);
  const symbolsKey = symbols.join(",");
  const handlersRef = useRef<ReturnType<ReturnType<typeof getBinanceWsService>["subscribe"]>[]>([]);

  const subscribe = useCallback(
    (syms: string[]) => {
      if (!syms.length) return;
      let service: ReturnType<typeof getBinanceWsService>;
      try {
        service = getBinanceWsService();
      } catch {
        return;
      }
      const handler = (ticker: Ticker) => setTicker(ticker);
      handlersRef.current = syms.map((sym) => service.subscribe(sym, handler));
    },
    // setTicker is a stable Zustand action — safe to omit from deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const unsubscribeAll = useCallback(() => {
    handlersRef.current.forEach((h) => h.unsubscribe());
    handlersRef.current = [];
  }, []);

  // Subscribe/resubscribe whenever the symbol list changes
  useEffect(() => {
    unsubscribeAll();
    subscribe(symbols);
    return unsubscribeAll;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbolsKey]);

  // Re-subscribe when the tab becomes visible again (handles cases where
  // the WS was closed while the tab was in background)
  useEffect(() => {
    function onVisible() {
      if (document.visibilityState !== "visible") return;
      unsubscribeAll();
      subscribe(symbols);
    }
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbolsKey]);
}

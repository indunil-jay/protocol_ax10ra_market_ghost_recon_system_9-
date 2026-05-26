"use client";

import { useEffect, useRef } from "react";
import { getBinanceWsService } from "@/infrastructure/market/websocket/binance-ws.service";
import { useMarketStore } from "@/presentation/store/market.store";
import type { Ticker } from "@/domain/market/market.types";

/**
 * Subscribes to one or more Binance ticker streams and writes updates
 * directly into the Zustand market store. Components can then read from
 * `useMarketStore(s => s.tickers[symbol])` for live prices.
 */
export function useBinanceTicker(symbols: string[]) {
  const setTicker = useMarketStore((s) => s.setTicker);
  const symbolsKey = symbols.join(",");

  const handlersRef = useRef<ReturnType<ReturnType<typeof getBinanceWsService>["subscribe"]>[]>([]);

  useEffect(() => {
    if (!symbols.length) return;

    let service: ReturnType<typeof getBinanceWsService>;
    try {
      service = getBinanceWsService();
    } catch {
      return;
    }

    const handler = (ticker: Ticker) => setTicker(ticker);
    handlersRef.current = symbols.map((sym) => service.subscribe(sym, handler));

    return () => {
      handlersRef.current.forEach((h) => h.unsubscribe());
      handlersRef.current = [];
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbolsKey]);
}

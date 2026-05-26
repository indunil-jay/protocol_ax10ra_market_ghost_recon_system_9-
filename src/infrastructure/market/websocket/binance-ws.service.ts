import { API_URLS } from "@/infrastructure/config/api.config";
import { WS_RECONNECT_DELAY, WS_MAX_RECONNECT_ATTEMPTS } from "@/infrastructure/config/constants";
import type { Ticker, BinanceTickerStream } from "@/domain/market/market.types";

const RECONNECT_DELAY = WS_RECONNECT_DELAY;
const MAX_RECONNECT_ATTEMPTS = WS_MAX_RECONNECT_ATTEMPTS;

export type TickerUpdateHandler = (ticker: Ticker) => void;

interface SubscriptionHandle {
  unsubscribe: () => void;
}

// ── Service ────────────────────────────────────────────────────────────────────

export class BinanceWebSocketService {
  private socket: WebSocket | null = null;
  private reconnectAttempts = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private subscribedSymbols = new Set<string>();
  private handlers = new Map<string, Set<TickerUpdateHandler>>();
  private isConnecting = false;
  private shouldReconnect = true;

  subscribe(symbol: string, handler: TickerUpdateHandler): SubscriptionHandle {
    const sym = symbol.toLowerCase();

    if (!this.handlers.has(sym)) {
      this.handlers.set(sym, new Set());
    }
    this.handlers.get(sym)!.add(handler);
    this.subscribedSymbols.add(sym);

    if (!this.isConnecting && (!this.socket || this.socket.readyState !== WebSocket.OPEN)) {
      this.connect();
    } else if (this.socket?.readyState === WebSocket.OPEN) {
      this.sendSubscribe([sym]);
    }

    return {
      unsubscribe: () => {
        this.handlers.get(sym)?.delete(handler);
        if (this.handlers.get(sym)?.size === 0) {
          this.handlers.delete(sym);
          this.subscribedSymbols.delete(sym);
          if (this.socket?.readyState === WebSocket.OPEN) {
            this.sendUnsubscribe([sym]);
          }
        }
      },
    };
  }

  disconnect() {
    this.shouldReconnect = false;
    this.clearReconnectTimer();
    this.socket?.close();
    this.socket = null;
    this.isConnecting = false;
  }

  private connect() {
    if (typeof window === "undefined") return;
    this.isConnecting = true;
    this.shouldReconnect = true;

    // Use combined stream for multiple symbols
    const streams = [...this.subscribedSymbols].map((s) => `${s}@ticker`).join("/");
    const url = streams.length > 0
      ? `${API_URLS.BINANCE_WS_COMBINED}?streams=${streams}`
      : `${API_URLS.BINANCE_WS}/btcusdt@ticker`;

    try {
      this.socket = new WebSocket(url);
    } catch {
      this.scheduleReconnect();
      return;
    }

    this.socket.onopen = () => {
      this.isConnecting = false;
      this.reconnectAttempts = 0;
    };

    this.socket.onmessage = (event: MessageEvent) => {
      try {
        const msg = JSON.parse(event.data as string);
        // Combined stream wraps in { stream, data }
        const data: BinanceTickerStream = msg.data ?? msg;
        if (data?.e !== "24hrTicker") return;

        const ticker = this.mapTicker(data);
        const sym = data.s.toLowerCase();
        this.handlers.get(sym)?.forEach((h) => h(ticker));
      } catch {
        // Ignore malformed messages
      }
    };

    this.socket.onerror = () => {
      this.isConnecting = false;
    };

    this.socket.onclose = () => {
      this.isConnecting = false;
      this.socket = null;
      if (this.shouldReconnect && this.reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
        this.scheduleReconnect();
      }
    };
  }

  private sendSubscribe(symbols: string[]) {
    if (this.socket?.readyState !== WebSocket.OPEN) return;
    const streams = symbols.map((s) => `${s}@ticker`);
    this.socket.send(
      JSON.stringify({ method: "SUBSCRIBE", params: streams, id: Date.now() })
    );
  }

  private sendUnsubscribe(symbols: string[]) {
    if (this.socket?.readyState !== WebSocket.OPEN) return;
    const streams = symbols.map((s) => `${s}@ticker`);
    this.socket.send(
      JSON.stringify({ method: "UNSUBSCRIBE", params: streams, id: Date.now() })
    );
  }

  private scheduleReconnect() {
    this.clearReconnectTimer();
    this.reconnectAttempts++;
    this.reconnectTimer = setTimeout(() => {
      if (this.subscribedSymbols.size > 0) this.connect();
    }, RECONNECT_DELAY * this.reconnectAttempts);
  }

  private clearReconnectTimer() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private mapTicker(data: BinanceTickerStream): Ticker {
    return {
      symbol: data.s,
      price: Number(data.c),
      priceChange: Number(data.p),
      priceChangePercent: Number(data.P),
      high24h: Number(data.h),
      low24h: Number(data.l),
      volume24h: Number(data.v),
      quoteVolume24h: Number(data.q),
      lastUpdated: data.E,
    };
  }
}

// Browser-only singleton — instantiated lazily in the hook
let _instance: BinanceWebSocketService | null = null;
export function getBinanceWsService(): BinanceWebSocketService {
  if (typeof window === "undefined") {
    throw new Error("BinanceWebSocketService is browser-only");
  }
  if (!_instance) _instance = new BinanceWebSocketService();
  return _instance;
}

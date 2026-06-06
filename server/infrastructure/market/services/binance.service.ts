import { API_URLS, API_DEFAULTS } from "@/infrastructure/config/api.config";
import type { Candle, Ticker, BinanceKlineRaw } from "@/domain/market/market.types";

// ── Fetch helper ───────────────────────────────────────────────────────────────

async function binanceFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_DEFAULTS.timeout);

  try {
    const res = await fetch(`${API_URLS.BINANCE_REST}${path}`, {
      ...init,
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`Binance ${path} → HTTP ${res.status}`);
    return res.json() as Promise<T>;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

// ── Mapper ─────────────────────────────────────────────────────────────────────

function mapKline(raw: BinanceKlineRaw): Candle {
  return {
    time: raw[0] / 1000,
    open: Number(raw[1]),
    high: Number(raw[2]),
    low: Number(raw[3]),
    close: Number(raw[4]),
    volume: Number(raw[5]),
  };
}

// ── Service ────────────────────────────────────────────────────────────────────

export class BinanceService {
  async getCandles(symbol: string, interval: string, limit = 500): Promise<Candle[]> {
    const params = new URLSearchParams({ symbol, interval, limit: String(limit) });
    const raw = await binanceFetch<BinanceKlineRaw[]>(`/klines?${params}`, {
      next: { revalidate: 60 },
    });
    return raw.map(mapKline);
  }

  async getTicker24h(symbol: string): Promise<Ticker> {
    const raw = await binanceFetch<{
      symbol: string;
      lastPrice: string;
      priceChange: string;
      priceChangePercent: string;
      highPrice: string;
      lowPrice: string;
      volume: string;
      quoteVolume: string;
    }>(`/ticker/24hr?symbol=${symbol}`);

    return {
      symbol: raw.symbol,
      price: Number(raw.lastPrice),
      priceChange: Number(raw.priceChange),
      priceChangePercent: Number(raw.priceChangePercent),
      high24h: Number(raw.highPrice),
      low24h: Number(raw.lowPrice),
      volume24h: Number(raw.volume),
      quoteVolume24h: Number(raw.quoteVolume),
      lastUpdated: Date.now(),
    };
  }

  async getMultipleTickers(symbols: string[]): Promise<Ticker[]> {
    if (!symbols.length) return [];
    // Binance batch endpoint: symbols=["BTCUSDT","ETHUSDT",...]
    const encoded = encodeURIComponent(JSON.stringify(symbols));
    const raw = await binanceFetch<Array<{
      symbol: string;
      lastPrice: string;
      priceChange: string;
      priceChangePercent: string;
      highPrice: string;
      lowPrice: string;
      volume: string;
      quoteVolume: string;
    }>>(`/ticker/24hr?symbols=${encoded}`);

    return raw.map((t) => ({
      symbol: t.symbol,
      price: Number(t.lastPrice),
      priceChange: Number(t.priceChange),
      priceChangePercent: Number(t.priceChangePercent),
      high24h: Number(t.highPrice),
      low24h: Number(t.lowPrice),
      volume24h: Number(t.volume),
      quoteVolume24h: Number(t.quoteVolume),
      lastUpdated: Date.now(),
    }));
  }
}

export const binanceService = new BinanceService();

// ─── Cache TTLs (milliseconds) ───────────────────────────────────────────────
export const CACHE_TTL = {
  TICKER: 10_000,        // 10s  — live price tickers
  CANDLES: 60_000,       // 1min — candlestick OHLCV
  MARKET_OVERVIEW: 30_000,
  FEAR_GREED: 3_600_000, // 1h
  NEWS: 300_000,         // 5min
  COIN_LIST: 86_400_000, // 24h
} as const;

// ─── Supported trading pairs ──────────────────────────────────────────────────
export const DEFAULT_SYMBOL = "BTCUSDT";
export const DEFAULT_TIMEFRAME = "1h";

export const TIMEFRAMES = [
  { label: "1m",  value: "1m",  binance: "1m"  },
  { label: "5m",  value: "5m",  binance: "5m"  },
  { label: "15m", value: "15m", binance: "15m" },
  { label: "1h",  value: "1h",  binance: "1h"  },
  { label: "4h",  value: "4h",  binance: "4h"  },
  { label: "1d",  value: "1d",  binance: "1d"  },
  { label: "1w",  value: "1w",  binance: "1w"  },
] as const;

export type Timeframe = (typeof TIMEFRAMES)[number]["value"];

// ─── Default candle limit ─────────────────────────────────────────────────────
export const CANDLE_LIMIT = 500;

// ─── WebSocket reconnect settings ────────────────────────────────────────────
export const WS_RECONNECT_DELAY = 3_000;
export const WS_MAX_RECONNECT_ATTEMPTS = 5;

// ─── Market scanner defaults ──────────────────────────────────────────────────
export const SCANNER_RSI_OVERSOLD = 30;
export const SCANNER_RSI_OVERBOUGHT = 70;

// ─── Pagination ───────────────────────────────────────────────────────────────
export const PAGE_SIZE = 20;

// ─── Top coins to watch by default ───────────────────────────────────────────
export const DEFAULT_WATCHLIST = [
  "BTCUSDT",
  "ETHUSDT",
  "BNBUSDT",
  "SOLUSDT",
  "XRPUSDT",
];

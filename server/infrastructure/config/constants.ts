export const CACHE_TTL = {
  TICKER: 10_000,
  CANDLES: 60_000,
  MARKET_OVERVIEW: 30_000,
  FEAR_GREED: 3_600_000,
  NEWS: 300_000,
  COIN_LIST: 86_400_000,
} as const;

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

export const CANDLE_LIMIT = 500;
export const WS_RECONNECT_DELAY = 3_000;
export const WS_MAX_RECONNECT_ATTEMPTS = 5;
export const SCANNER_RSI_OVERSOLD = 30;
export const SCANNER_RSI_OVERBOUGHT = 70;
export const PAGE_SIZE = 20;

export const DEFAULT_WATCHLIST = [
  "BTCUSDT", "ETHUSDT", "BNBUSDT", "SOLUSDT", "XRPUSDT",
];

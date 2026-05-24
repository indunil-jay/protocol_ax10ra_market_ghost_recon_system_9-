// ─── External API base URLs ───────────────────────────────────────────────────

export const API_URLS = {
  // Binance — spot public REST
  BINANCE_REST: "https://api.binance.com/api/v3",
  // Binance — WebSocket streams
  BINANCE_WS: "wss://stream.binance.com:9443/ws",
  BINANCE_WS_COMBINED: "wss://stream.binance.com:9443/stream",

  // Bybit — v5 public REST
  BYBIT_REST: "https://api.bybit.com/v5",

  // CoinGecko — free public API (no key required; pro key optional)
  COINGECKO_REST: "https://api.coingecko.com/api/v3",

  // Alternative.me — Fear & Greed index
  FEAR_GREED: "https://api.alternative.me/fng",

  // CryptoPanic — news (free tier)
  CRYPTOPANIC: "https://cryptopanic.com/api/free/v1/posts",

  // RSS feeds
  RSS_COINDESK: "https://www.coindesk.com/arc/outboundfeeds/rss",
  RSS_COINTELEGRAPH: "https://cointelegraph.com/rss",
} as const;

// ─── API-level request defaults ───────────────────────────────────────────────
export const API_DEFAULTS = {
  timeout: 10_000,
  retries: 3,
  retryDelay: 1_000,
} as const;

// ─── Rate-limit headroom (requests / minute) ──────────────────────────────────
export const RATE_LIMITS = {
  BINANCE: 1200,   // Binance allows 1200 req/min on REST
  COINGECKO: 30,   // Free tier: 30 calls/min
  CRYPTOPANIC: 60,
} as const;

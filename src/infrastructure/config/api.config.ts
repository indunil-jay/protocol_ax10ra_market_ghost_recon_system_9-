export const API_URLS = {
  BINANCE_REST: "https://api.binance.com/api/v3",
  BINANCE_WS: "wss://stream.binance.com:9443/ws",
  BINANCE_WS_COMBINED: "wss://stream.binance.com:9443/stream",
  BYBIT_REST: "https://api.bybit.com/v5",
  COINGECKO_REST: "https://api.coingecko.com/api/v3",
  FEAR_GREED: "https://api.alternative.me/fng",
  CRYPTOPANIC: "https://cryptopanic.com/api/free/v1/posts",
  RSS_COINDESK: "https://www.coindesk.com/arc/outboundfeeds/rss",
  RSS_COINTELEGRAPH: "https://cointelegraph.com/rss",
} as const;

export const API_DEFAULTS = {
  timeout: 10_000,
  retries: 3,
  retryDelay: 1_000,
} as const;

export const RATE_LIMITS = {
  BINANCE: 1200,
  COINGECKO: 30,
  CRYPTOPANIC: 60,
} as const;

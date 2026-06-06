export type BinanceKlineRaw = [
  number, string, string, string, string, string,
  number, string, number, string, string, string,
];

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Ticker {
  symbol: string;
  price: number;
  priceChange: number;
  priceChangePercent: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  quoteVolume24h: number;
  lastUpdated: number;
}

export interface CoinSummary {
  id: string;
  symbol: string;
  name: string;
  image: string;
  currentPrice: number;
  marketCap: number;
  marketCapRank: number;
  totalVolume: number;
  priceChange24h: number;
  priceChangePercent24h: number;
  ath: number;
  atl: number;
  circulatingSupply: number;
  totalSupply: number | null;
  sparklineIn7d: number[];
}

export interface GlobalMarketStats {
  totalMarketCap: number;
  totalVolume24h: number;
  btcDominance: number;
  ethDominance: number;
  activeCryptocurrencies: number;
  marketCapChangePercent24h: number;
}

export type FearGreedClassification =
  | "Extreme Fear"
  | "Fear"
  | "Neutral"
  | "Greed"
  | "Extreme Greed";

export interface FearGreedData {
  value: number;
  valueClassification: FearGreedClassification;
  timestamp: number;
  timeUntilUpdate: number;
}

export interface BinanceTickerStream {
  e: "24hrTicker";
  E: number;
  s: string;
  p: string;
  P: string;
  c: string;
  h: string;
  l: string;
  v: string;
  q: string;
}

export interface FuturesCoin {
  symbol: string;              // e.g. "BTCUSDT"
  baseAsset: string;           // e.g. "BTC"
  exchange: "binance" | "bybit";
  price: number;
  priceChangePercent24h: number;
  volume24h: number;           // quote volume in USDT
  openInterest: number;        // USDT value (0 if unavailable)
  fundingRate: number;         // current funding rate (e.g. 0.0001 = 0.01%)
  nextFundingTime: number;     // ms timestamp
  image: string;               // coin logo URL
  name: string;                // human-readable name
}

export interface BinanceKlineStream {
  e: "kline";
  E: number;
  s: string;
  k: {
    t: number; T: number; s: string; i: string;
    o: string; c: string; h: string; l: string;
    v: string; x: boolean; n: number;
  };
}

// ─── Raw Binance Kline (OHLCV) ────────────────────────────────────────────────
export type BinanceKlineRaw = [
  number,  // 0  open time
  string,  // 1  open
  string,  // 2  high
  string,  // 3  low
  string,  // 4  close
  string,  // 5  volume
  number,  // 6  close time
  string,  // 7  quote asset volume
  number,  // 8  number of trades
  string,  // 9  taker buy base asset volume
  string,  // 10 taker buy quote asset volume
  string,  // 11 ignore
];

// ─── Normalised candlestick ───────────────────────────────────────────────────
export interface Candle {
  time: number;  // Unix seconds (LW Charts format)
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// ─── Live ticker ──────────────────────────────────────────────────────────────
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

// ─── CoinGecko coin summary ───────────────────────────────────────────────────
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

// ─── Global market stats ──────────────────────────────────────────────────────
export interface GlobalMarketStats {
  totalMarketCap: number;
  totalVolume24h: number;
  btcDominance: number;
  ethDominance: number;
  activeCryptocurrencies: number;
  marketCapChangePercent24h: number;
}

// ─── Fear & Greed ─────────────────────────────────────────────────────────────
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

// ─── WebSocket stream payloads ────────────────────────────────────────────────
export interface BinanceTickerStream {
  e: "24hrTicker";
  E: number;   // event time
  s: string;   // symbol
  p: string;   // price change
  P: string;   // price change percent
  c: string;   // last price
  h: string;   // high
  l: string;   // low
  v: string;   // total traded base asset volume
  q: string;   // total traded quote asset volume
}

export interface BinanceKlineStream {
  e: "kline";
  E: number;
  s: string;
  k: {
    t: number;  // kline start time
    T: number;  // kline close time
    s: string;  // symbol
    i: string;  // interval
    o: string;  // open
    c: string;  // close
    h: string;  // high
    l: string;  // low
    v: string;  // volume
    x: boolean; // is kline closed
    n: number;  // number of trades
  };
}

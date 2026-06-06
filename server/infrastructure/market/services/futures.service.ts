import type { FuturesCoin } from "@/domain/market/market.types";

// ── Fetch helpers ──────────────────────────────────────────────────────────────

async function binanceFuturesFetch<T>(path: string): Promise<T> {
  const res = await fetch(`https://fapi.binance.com/fapi/v1${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 0 },
  });
  if (!res.ok) throw new Error(`Binance futures ${path} → HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

async function bybitFetch<T>(path: string): Promise<T> {
  const res = await fetch(`https://api.bybit.com/v5${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 0 },
  });
  if (!res.ok) throw new Error(`Bybit ${path} → HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

// ── Raw API shapes ─────────────────────────────────────────────────────────────

interface BinanceTicker24h {
  symbol: string;
  priceChangePercent: string;
  lastPrice: string;
  quoteVolume: string;
}

interface BinancePremiumIndex {
  symbol: string;
  lastFundingRate: string;
  nextFundingTime: number;
  markPrice: string;
  openInterest?: string;
}

interface BybitTicker {
  symbol: string;
  lastPrice: string;
  price24hPcnt: string;
  turnover24h: string;
  volume24h: string;
  openInterest: string;
  openInterestValue: string;
  fundingRate: string;
  nextFundingTime: string;
}

interface BybitResponse {
  retCode: number;
  result: { list: BybitTicker[] };
}

// ── Coin image cache (fetched from CoinGecko top-250 to enrich futures rows) ──

interface CGCoin { symbol: string; name: string; image: string }

let _cgCache: Map<string, { name: string; image: string }> | null = null;
let _cgCacheAt = 0;

async function getCoinGeckoMap(): Promise<Map<string, { name: string; image: string }>> {
  if (_cgCache && Date.now() - _cgCacheAt < 5 * 60 * 1000) return _cgCache;
  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1",
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return _cgCache ?? new Map();
    const coins: CGCoin[] = await res.json();
    _cgCache = new Map(coins.map((c) => [c.symbol.toUpperCase(), { name: c.name, image: c.image }]));
    _cgCacheAt = Date.now();
    return _cgCache;
  } catch {
    return _cgCache ?? new Map();
  }
}

// ── Service ────────────────────────────────────────────────────────────────────

export class FuturesService {
  private async getBinanceFutures(
    coinMap: Map<string, { name: string; image: string }>
  ): Promise<FuturesCoin[]> {
    const [tickers, premiumIdx] = await Promise.all([
      binanceFuturesFetch<BinanceTicker24h[]>("/ticker/24hr"),
      binanceFuturesFetch<BinancePremiumIndex[]>("/premiumIndex"),
    ]);

    const premiumMap = new Map(premiumIdx.map((p) => [p.symbol, p]));

    // Only USDT-margined perpetuals (exclude quarterly BTCUSDT_230630, etc.)
    const perpetuals = tickers.filter(
      (t) => t.symbol.endsWith("USDT") && !t.symbol.match(/_\d{6}$/)
    );

    return perpetuals.map((t) => {
      const base = t.symbol.replace("USDT", "");
      const pm = premiumMap.get(t.symbol);
      const coin = coinMap.get(base);
      return {
        symbol: t.symbol,
        baseAsset: base,
        exchange: "binance" as const,
        price: Number(t.lastPrice),
        priceChangePercent24h: Number(t.priceChangePercent),
        volume24h: Number(t.quoteVolume),
        openInterest: 0,
        fundingRate: pm ? Number(pm.lastFundingRate) : 0,
        nextFundingTime: pm?.nextFundingTime ?? 0,
        image: coin?.image ?? "",
        name: coin?.name ?? base,
      };
    });
  }

  private async getBybitFutures(
    coinMap: Map<string, { name: string; image: string }>
  ): Promise<FuturesCoin[]> {
    const data = await bybitFetch<BybitResponse>("/market/tickers?category=linear&limit=500");
    if (data.retCode !== 0) return [];

    // Only USDT linear perpetuals (exclude USDC and dated futures)
    const perpetuals = data.result.list.filter(
      (t) => t.symbol.endsWith("USDT") && !t.symbol.match(/-\d+$/)
    );

    return perpetuals.map((t) => {
      const base = t.symbol.replace("USDT", "");
      const coin = coinMap.get(base);
      return {
        symbol: t.symbol,
        baseAsset: base,
        exchange: "bybit" as const,
        price: Number(t.lastPrice),
        priceChangePercent24h: Number(t.price24hPcnt) * 100,
        volume24h: Number(t.turnover24h),
        openInterest: Number(t.openInterestValue),
        fundingRate: Number(t.fundingRate),
        nextFundingTime: Number(t.nextFundingTime),
        image: coin?.image ?? "",
        name: coin?.name ?? base,
      };
    });
  }

  async getCombined(): Promise<FuturesCoin[]> {
    const coinMap = await getCoinGeckoMap();
    const [binance, bybit] = await Promise.allSettled([
      this.getBinanceFutures(coinMap),
      this.getBybitFutures(coinMap),
    ]);

    const all: FuturesCoin[] = [];
    if (binance.status === "fulfilled") all.push(...binance.value);
    if (bybit.status === "fulfilled") all.push(...bybit.value);

    // Sort by 24h USD volume descending
    return all.sort((a, b) => b.volume24h - a.volume24h);
  }
}

export const futuresService = new FuturesService();

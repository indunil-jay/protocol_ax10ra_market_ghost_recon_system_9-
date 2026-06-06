import { API_URLS, API_DEFAULTS } from "@/infrastructure/config/api.config";
import type { CoinSummary, GlobalMarketStats } from "@/domain/market/market.types";

// ── Raw API shapes ─────────────────────────────────────────────────────────────

interface CGGlobalResponse {
  data: {
    total_market_cap: Record<string, number>;
    total_volume: Record<string, number>;
    market_cap_percentage: Record<string, number>;
    active_cryptocurrencies: number;
    market_cap_change_percentage_24h_usd: number;
  };
}

interface CGMarketCoin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  ath: number;
  atl: number;
  circulating_supply: number;
  total_supply: number | null;
  sparkline_in_7d?: { price: number[] };
}

// ── Fetch helper ───────────────────────────────────────────────────────────────

async function cgFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_DEFAULTS.timeout);

  try {
    const res = await fetch(`${API_URLS.COINGECKO_REST}${path}`, {
      ...init,
      signal: controller.signal,
      headers: { Accept: "application/json", ...init?.headers },
    });
    clearTimeout(timer);

    if (!res.ok) {
      throw new Error(`CoinGecko ${path} → HTTP ${res.status}`);
    }
    return res.json() as Promise<T>;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

// ── Mapper ─────────────────────────────────────────────────────────────────────

function mapCoin(raw: CGMarketCoin): CoinSummary {
  return {
    id: raw.id,
    symbol: raw.symbol.toUpperCase(),
    name: raw.name,
    image: raw.image,
    currentPrice: raw.current_price ?? 0,
    marketCap: raw.market_cap ?? 0,
    marketCapRank: raw.market_cap_rank ?? 0,
    totalVolume: raw.total_volume ?? 0,
    priceChange24h: raw.price_change_24h ?? 0,
    priceChangePercent24h: raw.price_change_percentage_24h ?? 0,
    ath: raw.ath ?? 0,
    atl: raw.atl ?? 0,
    circulatingSupply: raw.circulating_supply ?? 0,
    totalSupply: raw.total_supply ?? null,
    sparklineIn7d: raw.sparkline_in_7d?.price ?? [],
  };
}

// ── Service ────────────────────────────────────────────────────────────────────

export class CoinGeckoService {
  async getGlobalStats(): Promise<GlobalMarketStats> {
    const json = await cgFetch<CGGlobalResponse>("/global", {
      next: { revalidate: 30 },
    });
    const d = json.data;
    return {
      totalMarketCap: d.total_market_cap.usd ?? 0,
      totalVolume24h: d.total_volume.usd ?? 0,
      btcDominance: d.market_cap_percentage.btc ?? 0,
      ethDominance: d.market_cap_percentage.eth ?? 0,
      activeCryptocurrencies: d.active_cryptocurrencies,
      marketCapChangePercent24h: d.market_cap_change_percentage_24h_usd,
    };
  }

  async getTopCoins(page = 1, perPage = 100): Promise<CoinSummary[]> {
    const params = new URLSearchParams({
      vs_currency: "usd",
      order: "market_cap_desc",
      per_page: String(perPage),
      page: String(page),
      sparkline: "true",
      price_change_percentage: "24h",
    });
    const coins = await cgFetch<CGMarketCoin[]>(`/coins/markets?${params}`, {
      next: { revalidate: 60 },
    });
    return coins.map(mapCoin);
  }

  async getTopGainers(from: CoinSummary[], limit = 10): Promise<CoinSummary[]> {
    return [...from]
      .sort((a, b) => b.priceChangePercent24h - a.priceChangePercent24h)
      .slice(0, limit);
  }

  async getTopLosers(from: CoinSummary[], limit = 10): Promise<CoinSummary[]> {
    return [...from]
      .sort((a, b) => a.priceChangePercent24h - b.priceChangePercent24h)
      .slice(0, limit);
  }

  async searchCoins(query: string): Promise<{ id: string; name: string; symbol: string; thumb: string }[]> {
    const data = await cgFetch<{ coins: { id: string; name: string; symbol: string; thumb: string }[] }>(
      `/search?query=${encodeURIComponent(query)}`
    );
    return data.coins.slice(0, 20);
  }

  async getCoinDetail(id: string) {
    return cgFetch<Record<string, unknown>>(
      `/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=true`,
      { next: { revalidate: 60 } }
    );
  }
}

export const coinGeckoService = new CoinGeckoService();

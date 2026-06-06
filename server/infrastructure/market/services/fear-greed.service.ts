import { API_URLS } from "@/infrastructure/config/api.config";
import type { FearGreedData, FearGreedClassification } from "@/domain/market/market.types";

interface FGApiResponse {
  data: Array<{
    value: string;
    value_classification: string;
    timestamp: string;
    time_until_update?: string;
  }>;
}

export class FearGreedService {
  async getCurrent(): Promise<FearGreedData> {
    const res = await fetch(`${API_URLS.FEAR_GREED}/?limit=1&format=json`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`Fear & Greed API → HTTP ${res.status}`);

    const json: FGApiResponse = await res.json();
    const entry = json.data[0];

    return {
      value: Number(entry.value),
      valueClassification: entry.value_classification as FearGreedClassification,
      timestamp: Number(entry.timestamp) * 1000,
      timeUntilUpdate: Number(entry.time_until_update ?? 0),
    };
  }
}

export const fearGreedService = new FearGreedService();

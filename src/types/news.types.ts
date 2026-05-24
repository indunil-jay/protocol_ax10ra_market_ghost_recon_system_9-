export type NewsSentiment = "positive" | "negative" | "neutral";

export type NewsSource = "cryptopanic" | "coindesk" | "cointelegraph";

export interface NewsArticle {
  id: string;
  title: string;
  summary?: string;
  url: string;
  source: NewsSource;
  publishedAt: number; // Unix ms
  sentiment?: NewsSentiment;
  relatedCoins: string[]; // coin symbols e.g. ["BTC", "ETH"]
  imageUrl?: string;
}

export interface NewsFilters {
  source?: NewsSource;
  sentiment?: NewsSentiment;
  coin?: string;
  search?: string;
}

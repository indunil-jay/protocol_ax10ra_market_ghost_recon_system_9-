export type NewsSentiment = "positive" | "negative" | "neutral";
export type NewsSource = "cryptopanic" | "coindesk" | "cointelegraph";

export interface NewsArticle {
  id: string;
  title: string;
  summary?: string;
  url: string;
  source: NewsSource;
  publishedAt: number;
  sentiment?: NewsSentiment;
  relatedCoins: string[];
  imageUrl?: string;
}

export interface NewsFilters {
  source?: NewsSource;
  sentiment?: NewsSentiment;
  coin?: string;
  search?: string;
}

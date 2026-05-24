export interface WatchlistItemData {
  id: string;
  userId: string;
  symbol: string;
  coinId: string;
  name: string;
  imageUrl: string | null;
  addedAt: Date;
}

export interface AddWatchlistItemData {
  userId: string;
  symbol: string;
  coinId: string;
  name: string;
  imageUrl?: string;
}

export interface IWatchlistRepository {
  findByUserId(userId: string): Promise<WatchlistItemData[]>;
  isWatched(userId: string, symbol: string): Promise<boolean>;
  add(data: AddWatchlistItemData): Promise<WatchlistItemData>;
  remove(userId: string, symbol: string): Promise<WatchlistItemData | null>;
}

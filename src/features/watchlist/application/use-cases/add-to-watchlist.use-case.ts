import type { IWatchlistRepository, WatchlistItemData } from "../../domain/interfaces/watchlist-repository.interface";

export interface AddToWatchlistDto {
  symbol: string;
  coinId: string;
  name: string;
  imageUrl?: string;
}

export class AddToWatchlistUseCase {
  constructor(private readonly watchlistRepo: IWatchlistRepository) {}

  async execute(userId: string, dto: AddToWatchlistDto): Promise<WatchlistItemData> {
    return this.watchlistRepo.add({ userId, ...dto });
  }
}

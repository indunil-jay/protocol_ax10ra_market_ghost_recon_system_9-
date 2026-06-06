import type { IWatchlistRepository } from "@/domain/watchlist/interfaces/watchlist-repository.interface";

export class RemoveFromWatchlistUseCase {
  constructor(private readonly watchlistRepo: IWatchlistRepository) {}

  async execute(userId: string, symbol: string): Promise<void> {
    await this.watchlistRepo.remove(userId, symbol);
  }
}

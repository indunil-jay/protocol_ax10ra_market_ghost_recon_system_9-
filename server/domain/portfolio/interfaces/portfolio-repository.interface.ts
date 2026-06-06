import type { HoldingEntity } from "@/domain/portfolio/entities/holding.entity";

export interface CreateHoldingData {
  userId: string;
  coinId: string;
  symbol: string;
  name: string;
  quantity: string;
  averageBuyPrice: string;
  imageUrl?: string;
}

export interface UpdateHoldingData {
  quantity?: string;
  averageBuyPrice?: string;
  notes?: string;
}

export interface IPortfolioRepository {
  findHoldingsByUserId(userId: string): Promise<HoldingEntity[]>;
  findHoldingById(id: string, userId: string): Promise<HoldingEntity | null>;
  findHoldingByCoinId(userId: string, coinId: string): Promise<HoldingEntity | null>;
  createHolding(data: CreateHoldingData): Promise<HoldingEntity>;
  updateHolding(id: string, userId: string, data: UpdateHoldingData): Promise<HoldingEntity | null>;
  deleteHolding(id: string, userId: string): Promise<HoldingEntity | null>;
}

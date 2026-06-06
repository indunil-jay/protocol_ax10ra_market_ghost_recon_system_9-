export interface AddHoldingDto {
  coinId: string;
  symbol: string;
  name: string;
  quantity: number;
  averageBuyPrice: number;
  imageUrl?: string;
}

export interface UpdateHoldingDto {
  holdingId: string;
  quantity?: number;
  averageBuyPrice?: number;
  notes?: string;
}

export interface HoldingDto {
  id: string;
  userId: string;
  coinId: string;
  symbol: string;
  name: string;
  quantity: number;
  averageBuyPrice: number;
  imageUrl: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

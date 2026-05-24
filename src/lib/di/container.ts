/**
 * Composition Root — the single place where the entire dependency graph is wired.
 * Infrastructure implementations are injected into application use cases via their
 * domain interfaces. Nothing outside this file knows which concrete classes are used.
 */

import { db } from "@/lib/db";

// ── Infrastructure ────────────────────────────────────────────────────────────
import { DrizzleUserRepository } from "@/features/auth/infrastructure/repositories/drizzle-user.repository";
import { DrizzlePortfolioRepository } from "@/features/portfolio/infrastructure/repositories/drizzle-portfolio.repository";
import { DrizzleWatchlistRepository } from "@/features/watchlist/infrastructure/repositories/drizzle-watchlist.repository";

// ── Application: Auth ─────────────────────────────────────────────────────────
import { RegisterUseCase } from "@/features/auth/application/use-cases/register.use-case";
import { GetCurrentUserUseCase } from "@/features/auth/application/use-cases/get-current-user.use-case";
import { VerifyCredentialsUseCase } from "@/features/auth/application/use-cases/verify-credentials.use-case";

// ── Application: Portfolio ────────────────────────────────────────────────────
import { AddHoldingUseCase } from "@/features/portfolio/application/use-cases/add-holding.use-case";
import { RemoveHoldingUseCase } from "@/features/portfolio/application/use-cases/remove-holding.use-case";
import { UpdateHoldingUseCase } from "@/features/portfolio/application/use-cases/update-holding.use-case";

// ── Application: Watchlist ────────────────────────────────────────────────────
import { AddToWatchlistUseCase } from "@/features/watchlist/application/use-cases/add-to-watchlist.use-case";
import { RemoveFromWatchlistUseCase } from "@/features/watchlist/application/use-cases/remove-from-watchlist.use-case";

// ── Repositories (singletons — one DB connection pool, shared across requests) ─
const userRepository = new DrizzleUserRepository(db);
const portfolioRepository = new DrizzlePortfolioRepository(db);
const watchlistRepository = new DrizzleWatchlistRepository(db);

// ── Container (use-case singletons injected with their repository dependencies) ─
export const container = {
  // Auth
  registerUseCase: new RegisterUseCase(userRepository),
  getCurrentUserUseCase: new GetCurrentUserUseCase(userRepository),
  verifyCredentialsUseCase: new VerifyCredentialsUseCase(userRepository),

  // Portfolio
  addHoldingUseCase: new AddHoldingUseCase(portfolioRepository),
  removeHoldingUseCase: new RemoveHoldingUseCase(portfolioRepository),
  updateHoldingUseCase: new UpdateHoldingUseCase(portfolioRepository),

  // Watchlist
  addToWatchlistUseCase: new AddToWatchlistUseCase(watchlistRepository),
  removeFromWatchlistUseCase: new RemoveFromWatchlistUseCase(watchlistRepository),
} as const;

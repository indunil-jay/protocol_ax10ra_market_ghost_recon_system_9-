/**
 * Composition Root — the single place where the entire dependency graph is wired.
 * Infrastructure implementations are injected into application use cases via
 * their domain interfaces. Nothing outside this file knows which concrete classes are used.
 */
import { db } from "@/infrastructure/database/client";

// ── Infrastructure: Repositories ─────────────────────────────────────────────
import { DrizzleUserRepository } from "@/infrastructure/auth/repositories/drizzle-user.repository";
import { DrizzlePortfolioRepository } from "@/infrastructure/portfolio/repositories/drizzle-portfolio.repository";
import { DrizzleWatchlistRepository } from "@/infrastructure/watchlist/repositories/drizzle-watchlist.repository";

// ── Application: Auth use cases ───────────────────────────────────────────────
import { RegisterUseCase } from "@/application/auth/use-cases/register.use-case";
import { GetCurrentUserUseCase } from "@/application/auth/use-cases/get-current-user.use-case";
import { VerifyCredentialsUseCase } from "@/application/auth/use-cases/verify-credentials.use-case";

// ── Application: Portfolio use cases ─────────────────────────────────────────
import { AddHoldingUseCase } from "@/application/portfolio/use-cases/add-holding.use-case";
import { RemoveHoldingUseCase } from "@/application/portfolio/use-cases/remove-holding.use-case";
import { UpdateHoldingUseCase } from "@/application/portfolio/use-cases/update-holding.use-case";

// ── Application: Watchlist use cases ─────────────────────────────────────────
import { AddToWatchlistUseCase } from "@/application/watchlist/use-cases/add-to-watchlist.use-case";
import { RemoveFromWatchlistUseCase } from "@/application/watchlist/use-cases/remove-from-watchlist.use-case";

// ── Repositories (singletons — share one connection pool) ────────────────────
const userRepository = new DrizzleUserRepository(db);
const portfolioRepository = new DrizzlePortfolioRepository(db);
const watchlistRepository = new DrizzleWatchlistRepository(db);

// ── Container — inject repositories into use cases ───────────────────────────
export const container = {
  registerUseCase:            new RegisterUseCase(userRepository),
  getCurrentUserUseCase:      new GetCurrentUserUseCase(userRepository),
  verifyCredentialsUseCase:   new VerifyCredentialsUseCase(userRepository),

  addHoldingUseCase:          new AddHoldingUseCase(portfolioRepository),
  removeHoldingUseCase:       new RemoveHoldingUseCase(portfolioRepository),
  updateHoldingUseCase:       new UpdateHoldingUseCase(portfolioRepository),

  addToWatchlistUseCase:      new AddToWatchlistUseCase(watchlistRepository),
  removeFromWatchlistUseCase: new RemoveFromWatchlistUseCase(watchlistRepository),
} as const;

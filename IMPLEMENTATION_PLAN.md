# CryptoAnalyzer — Full Implementation Plan

> **Architecture:** Clean Architecture (domain → application → infrastructure → presentation)  
> **Stack:** Next.js 16 App Router · TypeScript · Tailwind CSS v4 · shadcn/ui · Zustand · TanStack Query · Drizzle ORM · PostgreSQL · NextAuth  
> **Free APIs:** Binance · CoinGecko · Alternative.me · CryptoPanic · CoinDesk RSS · Cointelegraph RSS

---

## Status Legend

| Symbol | Meaning |
|--------|---------|
| ✅ | Complete |
| 🔄 | In Progress |
| ⬜ | Pending |

---

## PHASE 0 — Foundation (✅ Complete)

- ✅ Clean Architecture layers (domain / application / infrastructure / presentation)
- ✅ PostgreSQL schema via Drizzle ORM (users, accounts, sessions, watchlistItems, holdings, portfolioSnapshots)
- ✅ NextAuth JWT sessions — credentials + GitHub + Google OAuth
- ✅ Zustand stores: market, portfolio, watchlist (persisted), UI (persisted)
- ✅ TanStack React Query provider
- ✅ shadcn/ui base components (Button, Card, Form, Input, Label, Separator, Alert, Badge)
- ✅ Dark-mode-first CSS with crypto tokens (`--bullish`, `--bearish`)
- ✅ Domain types: Candle, Ticker, CoinSummary, GlobalMarketStats, FearGreedData, etc.
- ✅ DI container wiring repositories + use cases
- ✅ Formatters: formatPrice, formatPercent, formatVolume, formatLargeNumber

---

## PHASE 1 — Platform Shell + Live Dashboard (✅ Complete)

- ✅ CoinGecko service (global stats, top coins, search)
- ✅ Fear & Greed service (Alternative.me)
- ✅ Binance REST service (candles, tickers)
- ✅ API routes: /api/market/overview, /api/market/fear-greed, /api/market/coins, /api/market/gainers-losers, /api/market/candles
- ✅ Platform layout: collapsible sidebar + sticky header + live ticker strip
- ✅ Dashboard: MarketOverviewCards, FearGreedWidget (SVG gauge), TopMovers, MarketTable (sortable + sparklines), WatchlistWidget
- ✅ Binance WebSocket service (browser singleton, auto-reconnect, combined stream)
- ✅ `useBinanceTicker` hook → Zustand market store

---

## PHASE 2 — Trading Charts (⬜ Next)

**Goal:** Full-featured candlestick chart page with live candles, technical indicators, and timeframe switching.

### 2.1 — Page & Route

| File | Description |
|------|-------------|
| `src/app/(platform)/charts/[symbol]/page.tsx` | Chart page — SSR symbol metadata |
| `src/app/(platform)/charts/[symbol]/loading.tsx` | Skeleton loading state |

### 2.2 — Technical Analysis Engine

| File | Description |
|------|-------------|
| `src/infrastructure/analysis/ta.engine.ts` | Core engine — wraps `technicalindicators` npm package |
| `src/infrastructure/analysis/indicators/rsi.indicator.ts` | RSI calculation + signal |
| `src/infrastructure/analysis/indicators/macd.indicator.ts` | MACD line, signal, histogram |
| `src/infrastructure/analysis/indicators/ema.indicator.ts` | EMA (multiple periods) |
| `src/infrastructure/analysis/indicators/sma.indicator.ts` | SMA (multiple periods) |
| `src/infrastructure/analysis/indicators/bollinger.indicator.ts` | Bollinger Bands (upper/middle/lower) |
| `src/infrastructure/analysis/indicators/atr.indicator.ts` | ATR — Average True Range |
| `src/infrastructure/analysis/indicators/stochastic.indicator.ts` | Stochastic %K/%D |
| `src/infrastructure/analysis/indicators/obv.indicator.ts` | On-Balance Volume |
| `src/infrastructure/analysis/indicators/vwap.indicator.ts` | VWAP |

### 2.3 — Chart Components

| File | Description |
|------|-------------|
| `src/presentation/charts/components/CandlestickChart.tsx` | Main chart — TradingView Lightweight Charts |
| `src/presentation/charts/components/ChartToolbar.tsx` | Symbol input + timeframe tabs + indicator toggles |
| `src/presentation/charts/components/IndicatorPanel.tsx` | RSI / MACD oscillator sub-panes below main chart |
| `src/presentation/charts/components/VolumePanel.tsx` | Volume histogram overlay |
| `src/presentation/charts/components/ChartLegend.tsx` | OHLCV + indicator values on hover |
| `src/presentation/charts/components/SymbolSearch.tsx` | Combobox — search coins, navigate to chart |
| `src/presentation/charts/components/PriceHeader.tsx` | Live price, 24h change, high/low for the symbol |

### 2.4 — Chart Hooks

| File | Description |
|------|-------------|
| `src/presentation/charts/hooks/useCandles.ts` | React Query — fetch + cache candle data |
| `src/presentation/charts/hooks/useChartIndicators.ts` | Calculate + memoize all indicators from candle data |
| `src/presentation/charts/hooks/useLiveCandle.ts` | WebSocket — subscribe to kline stream, patch last candle |
| `src/presentation/charts/hooks/useSymbolSearch.ts` | Debounced CoinGecko search hook |

### 2.5 — Binance Kline WebSocket

| File | Description |
|------|-------------|
| `src/infrastructure/market/websocket/binance-kline.service.ts` | Subscribe to `<symbol>@kline_<interval>` stream |

### 2.6 — Chart Store

| File | Description |
|------|-------------|
| `src/presentation/store/chart.store.ts` | Zustand — activeSymbol, interval, enabled indicators, drawing mode |

### 2.7 — API Route

| Route | Description |
|-------|-------------|
| `GET /api/market/candles?symbol=&interval=&limit=` | Already done ✅ |
| `GET /api/market/ticker/[symbol]` | Single symbol 24h ticker from Binance |

### Key Technical Decisions
- Use `lightweight-charts` v4 (already in package.json) — IChartApi + ISeriesApi
- Indicator overlays (EMA/SMA/BB) drawn as `LineSeries` on the main pane
- RSI/MACD rendered as separate `HistogramSeries` + `LineSeries` in sub-panes
- Live candle: WebSocket patches the last candle via `series.update()`
- All indicator calculations are memoized with `useMemo` keyed on `[candles, params]`

---

## PHASE 3 — Market Scanner (⬜)

**Goal:** Real-time scanner that screens top 50+ coins for RSI, MACD, breakout, and volume spike conditions.

### 3.1 — Page

| File | Description |
|------|-------------|
| `src/app/(platform)/scanner/page.tsx` | Scanner page |
| `src/app/(platform)/scanner/loading.tsx` | Loading skeleton |

### 3.2 — Scanner Engine

| File | Description |
|------|-------------|
| `src/infrastructure/analysis/scanner.engine.ts` | Runs all screener criteria against OHLCV data |
| `src/infrastructure/analysis/criteria/rsi.criteria.ts` | RSI oversold (< 30) / overbought (> 70) |
| `src/infrastructure/analysis/criteria/macd-crossover.criteria.ts` | MACD line crosses signal line |
| `src/infrastructure/analysis/criteria/breakout.criteria.ts` | Price breaks 20-period resistance/support |
| `src/infrastructure/analysis/criteria/volume-spike.criteria.ts` | Volume > 2× 20-period average |
| `src/infrastructure/analysis/criteria/ema-crossover.criteria.ts` | EMA 9 crosses EMA 21 |

### 3.3 — API Routes

| Route | Description |
|-------|-------------|
| `GET /api/scanner?criteria=rsi_oversold,macd_crossover&interval=1h` | Run scanner, return matches |

### 3.4 — Scanner Components

| File | Description |
|------|-------------|
| `src/presentation/scanner/components/ScannerFilters.tsx` | Multi-select criteria picker + timeframe selector |
| `src/presentation/scanner/components/ScannerResults.tsx` | Results table — coin, signal, value, timeframe, action |
| `src/presentation/scanner/components/ScannerSignalBadge.tsx` | Color-coded badge per signal type |
| `src/presentation/scanner/hooks/useScanner.ts` | React Query — poll scanner results every 60s |

### 3.5 — Domain Types

| File | Description |
|------|-------------|
| `src/domain/market/scanner.types.ts` | ScannerCriteria, ScannerResult, ScannerSignal enums |

---

## PHASE 4 — Learning Center (⬜)

**Goal:** Comprehensive educational library for technical indicators and chart patterns, each with interactive visualizations.

### 4.1 — Pages

| File | Description |
|------|-------------|
| `src/app/(platform)/learn/indicators/page.tsx` | Indicator library index |
| `src/app/(platform)/learn/indicators/[slug]/page.tsx` | Individual indicator detail page |
| `src/app/(platform)/learn/patterns/page.tsx` | Pattern library index |
| `src/app/(platform)/learn/patterns/[slug]/page.tsx` | Individual pattern detail page |

### 4.2 — Content Data Layer

| File | Description |
|------|-------------|
| `src/infrastructure/content/indicators/rsi.content.ts` | RSI — formula, usage, entry/exit, risk rules |
| `src/infrastructure/content/indicators/macd.content.ts` | MACD content |
| `src/infrastructure/content/indicators/ema.content.ts` | EMA content |
| `src/infrastructure/content/indicators/sma.content.ts` | SMA content |
| `src/infrastructure/content/indicators/bollinger.content.ts` | Bollinger Bands content |
| `src/infrastructure/content/indicators/atr.content.ts` | ATR content |
| `src/infrastructure/content/indicators/stochastic.content.ts` | Stochastic content |
| `src/infrastructure/content/indicators/obv.content.ts` | OBV content |
| `src/infrastructure/content/indicators/vwap.content.ts` | VWAP content |
| `src/infrastructure/content/indicators/index.ts` | Exports all indicator content as map |
| `src/infrastructure/content/patterns/doji.content.ts` | Doji candlestick — detection, psychology, example |
| `src/infrastructure/content/patterns/hammer.content.ts` | Hammer |
| `src/infrastructure/content/patterns/engulfing.content.ts` | Bullish/Bearish Engulfing |
| `src/infrastructure/content/patterns/morning-star.content.ts` | Morning Star / Evening Star |
| `src/infrastructure/content/patterns/head-shoulders.content.ts` | H&S + inverse H&S |
| `src/infrastructure/content/patterns/double-top-bottom.content.ts` | Double Top / Double Bottom |
| `src/infrastructure/content/patterns/triangle.content.ts` | Ascending / Descending / Symmetrical Triangle |
| `src/infrastructure/content/patterns/flag-pennant.content.ts` | Bull/Bear Flag + Pennant |
| `src/infrastructure/content/patterns/index.ts` | Exports all pattern content as map |

### 4.3 — Content Domain Types

| File | Description |
|------|-------------|
| `src/domain/market/indicator.types.ts` | Already has IndicatorContent — extend if needed |
| `src/domain/market/pattern.types.ts` | PatternContent: name, type, psychology, entry, stopLoss, target, reliability |

### 4.4 — Learning Components

| File | Description |
|------|-------------|
| `src/presentation/learn/components/IndicatorCard.tsx` | Card in index grid — name, category, brief description |
| `src/presentation/learn/components/IndicatorDetail.tsx` | Full detail — formula, how it works, chart preview |
| `src/presentation/learn/components/FormulaBlock.tsx` | Styled formula display (code-like, monospace) |
| `src/presentation/learn/components/StrategyTable.tsx` | Entry/exit/stop conditions in table format |
| `src/presentation/learn/components/InteractiveIndicatorChart.tsx` | Live BTC chart with the indicator applied (Lightweight Charts) |
| `src/presentation/learn/components/PatternCard.tsx` | Pattern card with mini candlestick illustration |
| `src/presentation/learn/components/PatternDetail.tsx` | Full pattern detail with SVG illustration + rules |
| `src/presentation/learn/components/CandlestickIllustration.tsx` | Pure SVG candlestick pattern diagrams |
| `src/presentation/learn/components/LearnSidebar.tsx` | Navigation sidebar within the learn section |

### Key Decisions
- All content is static TypeScript objects (zero DB, instant load)
- Interactive chart on each page uses the real TA engine on live BTC data
- Pattern SVG illustrations are hand-crafted or generated from coordinate arrays

---

## PHASE 5 — Crypto News (⬜)

**Goal:** Aggregated, filterable news feed from CryptoPanic + CoinDesk RSS + Cointelegraph RSS.

### 5.1 — Page

| File | Description |
|------|-------------|
| `src/app/(platform)/news/page.tsx` | News feed page |

### 5.2 — News Services

| File | Description |
|------|-------------|
| `src/infrastructure/news/services/cryptopanic.service.ts` | CryptoPanic free API — posts, sentiment |
| `src/infrastructure/news/services/rss.service.ts` | Generic RSS parser using `rss-parser` — CoinDesk, Cointelegraph |
| `src/infrastructure/news/services/news-aggregator.service.ts` | Merge + deduplicate + sort all sources |

### 5.3 — API Route

| Route | Description |
|-------|-------------|
| `GET /api/news?coin=BTC&page=1` | Aggregated news with optional coin filter |

### 5.4 — Domain Types

| File | Description |
|------|-------------|
| `src/domain/market/news.types.ts` | NewsArticle: title, url, source, publishedAt, sentiment, coins[], imageUrl |

### 5.5 — News Components

| File | Description |
|------|-------------|
| `src/presentation/news/components/NewsCard.tsx` | Article card — title, source, time, sentiment badge, coin tags |
| `src/presentation/news/components/NewsFeed.tsx` | Infinite-scroll list of NewsCards |
| `src/presentation/news/components/NewsFilters.tsx` | Filter bar — by coin, by source, by sentiment |
| `src/presentation/news/components/SentimentBadge.tsx` | Bullish / Bearish / Neutral tag |
| `src/presentation/news/components/TrendingTopics.tsx` | Most mentioned coins in recent news |
| `src/presentation/news/hooks/useNews.ts` | React Query — paginated news with infinite query |

---

## PHASE 6 — Portfolio Tracker (⬜)

**Goal:** Auth-protected portfolio with holdings, live PnL, allocation breakdown, and performance history.

### 6.1 — Pages

| File | Description |
|------|-------------|
| `src/app/(platform)/portfolio/page.tsx` | Portfolio overview (requires session) |
| `src/app/(platform)/portfolio/loading.tsx` | Skeleton |

### 6.2 — API Routes

| Route | Description |
|-------|-------------|
| `GET /api/portfolio` | Get all holdings for current user |
| `POST /api/portfolio` | Add new holding |
| `PATCH /api/portfolio/[id]` | Update holding quantity / buy price |
| `DELETE /api/portfolio/[id]` | Remove holding |
| `POST /api/portfolio/snapshot` | Save portfolio value snapshot |

### 6.3 — Application Layer (already scaffolded)

| File | Status |
|------|--------|
| `src/application/portfolio/use-cases/add-holding.use-case.ts` | ✅ Exists |
| `src/application/portfolio/use-cases/remove-holding.use-case.ts` | ✅ Exists |
| `src/application/portfolio/use-cases/update-holding.use-case.ts` | ✅ Exists |

### 6.4 — Portfolio Components

| File | Description |
|------|-------------|
| `src/presentation/portfolio/components/PortfolioSummaryCards.tsx` | Total value, total PnL, best/worst performer |
| `src/presentation/portfolio/components/HoldingsTable.tsx` | Sortable holdings — coin, qty, avg buy, current, PnL, allocation |
| `src/presentation/portfolio/components/AllocationChart.tsx` | Recharts donut chart — % allocation per coin |
| `src/presentation/portfolio/components/PerformanceChart.tsx` | Recharts area chart — portfolio value over time |
| `src/presentation/portfolio/components/AddHoldingForm.tsx` | Modal form — search coin, enter qty + buy price |
| `src/presentation/portfolio/components/EditHoldingModal.tsx` | Edit quantity / average buy price |
| `src/presentation/portfolio/hooks/usePortfolio.ts` | React Query — holdings + live prices merged |
| `src/presentation/portfolio/actions/portfolio.actions.ts` | ✅ Exists — server actions |

---

## PHASE 7 — AI Token Analysis (⬜)

**Goal:** Per-token analysis page — aggregate live data, run TA, detect patterns, generate bullish/bearish summary with risk score.

### 7.1 — Pages

| File | Description |
|------|-------------|
| `src/app/(platform)/analysis/page.tsx` | Search landing — token search input |
| `src/app/(platform)/analysis/[token]/page.tsx` | Token analysis results |

### 7.2 — Analysis Engine

| File | Description |
|------|-------------|
| `src/infrastructure/analysis/pattern-detection.engine.ts` | Detect candlestick + chart patterns from OHLCV |
| `src/infrastructure/analysis/pattern-detection/candlestick-patterns.ts` | Doji, Hammer, Engulfing, Morning Star, Shooting Star |
| `src/infrastructure/analysis/pattern-detection/chart-patterns.ts` | Double Top/Bottom, H&S, Triangle detection heuristics |
| `src/infrastructure/analysis/signal-aggregator.ts` | Aggregate RSI+MACD+Patterns → overall signal + confidence |
| `src/infrastructure/analysis/risk-scorer.ts` | ATR-based + trend-based risk score (1–10) |
| `src/infrastructure/analysis/trend-analyzer.ts` | Trend: Uptrend / Downtrend / Sideways via EMA slope |
| `src/infrastructure/analysis/summary-generator.ts` | Rule-based text summary (bullish/bearish/neutral) |

### 7.3 — API Route

| Route | Description |
|-------|-------------|
| `GET /api/analysis/[token]?interval=1h` | Full analysis: candles + indicators + patterns + summary + risk score |

### 7.4 — Analysis Components

| File | Description |
|------|-------------|
| `src/presentation/analysis/components/AnalysisHeader.tsx` | Token name, price, 24h stats |
| `src/presentation/analysis/components/SignalSummaryCard.tsx` | Overall signal (Bullish/Bearish/Neutral) + confidence % |
| `src/presentation/analysis/components/RiskScoreGauge.tsx` | SVG gauge — risk score 1–10 with color coding |
| `src/presentation/analysis/components/IndicatorReadings.tsx` | Table: each indicator, current value, signal |
| `src/presentation/analysis/components/DetectedPatterns.tsx` | List of detected patterns with descriptions |
| `src/presentation/analysis/components/TrendAnalysisCard.tsx` | Trend direction + supporting EMAs |
| `src/presentation/analysis/components/VolatilityCard.tsx` | ATR value + "High/Medium/Low volatility" classification |
| `src/presentation/analysis/components/AnalysisChart.tsx` | Chart with all detected signals marked |
| `src/presentation/analysis/hooks/useTokenAnalysis.ts` | React Query — fetch + cache analysis |

---

## PHASE 8 — Watchlist DB Sync (⬜)

**Goal:** Persist watchlist to PostgreSQL for authenticated users (currently localStorage-only).

### 8.1 — Server Actions

| File | Description |
|------|-------------|
| `src/presentation/watchlist/actions/watchlist.actions.ts` | ✅ Exists — add/remove server actions |

### 8.2 — Hydration Hook

| File | Description |
|------|-------------|
| `src/presentation/hooks/useWatchlistSync.ts` | On login: fetch DB watchlist → merge with Zustand store |

---

## Cross-Cutting Tasks

### Error Boundaries

| File | Description |
|------|-------------|
| `src/presentation/shared/components/ErrorBoundary.tsx` | React error boundary with retry button |
| `src/presentation/shared/components/ApiError.tsx` | Inline API error state with retry |

### SEO & Metadata

| Page | Metadata |
|------|---------|
| `/dashboard` | "Live Crypto Dashboard — CryptoAnalyzer" |
| `/charts/[symbol]` | Dynamic: "BTC/USDT Chart — Live Price" |
| `/learn/indicators/[slug]` | Dynamic: "RSI Indicator — Complete Guide" |
| `/analysis/[token]` | Dynamic: "BTC AI Analysis — Buy or Sell?" |

### PWA / Performance

| Task | Description |
|------|-------------|
| Add `next-pwa` or manifest.json | App installable on mobile |
| Image lazy loading | Already uses `next/image` — ensure `priority` on above-fold images |
| Route prefetching | `<Link prefetch>` on nav items |
| Streaming with Suspense | Wrap heavy server components in `<Suspense>` |

---

## Implementation Order (Recommended)

```
Phase 2 → Charts + TA Engine       (highest visual impact, foundation for Phase 3+7)
Phase 3 → Market Scanner           (reuses Phase 2 TA Engine)
Phase 4 → Learning Center          (reuses Phase 2 TA Engine for interactive charts)
Phase 5 → News                     (independent, quick to build)
Phase 6 → Portfolio                (application layer already done, just UI needed)
Phase 7 → AI Token Analysis        (builds on Phase 2 + 3 engines)
Phase 8 → Watchlist DB sync        (polish — server actions already scaffolded)
```

---

## File Count Estimate

| Phase | New Files | Effort |
|-------|-----------|--------|
| Phase 2 — Charts | ~18 files | High |
| Phase 3 — Scanner | ~10 files | Medium |
| Phase 4 — Learn Center | ~30 files | High (content is manual) |
| Phase 5 — News | ~10 files | Low-Medium |
| Phase 6 — Portfolio | ~10 files | Medium |
| Phase 7 — AI Analysis | ~15 files | High |
| Phase 8 — Watchlist sync | ~2 files | Low |
| **Total remaining** | **~95 files** | |

---

## Dependencies Already Installed

```json
"technicalindicators": "^3.1.0",   ← TA engine (RSI, MACD, EMA, BB, etc.)
"lightweight-charts": "^4.x",       ← TradingView charts
"recharts": "^2.x",                  ← Portfolio charts
"rss-parser": "^3.x",               ← News RSS feeds
"framer-motion": "^12.x",           ← Animations
"date-fns": "^4.x",                 ← Date formatting
```

No additional npm installs required for Phases 2–8.

---

## Environment Variables Needed

```env
# Already required
NEXTAUTH_SECRET=
DATABASE_URL=

# Optional (OAuth)
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Optional (higher rate limits)
COINGECKO_API_KEY=       # Pro key — free tier is 30 req/min without it
CRYPTOPANIC_API_KEY=     # Free tier key from cryptopanic.com
```

---

*Generated: 2026-05-26 | Last phase completed: Phase 1*

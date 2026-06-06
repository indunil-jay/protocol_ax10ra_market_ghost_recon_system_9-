import type { IndicatorContent } from "@/domain/market/indicator.types";

export const INDICATORS: IndicatorContent[] = [
  {
    id: "rsi",
    name: "RSI — Relative Strength Index",
    shortDescription:
      "A momentum oscillator (0–100) that measures the speed and magnitude of recent price changes to identify overbought and oversold conditions.",
    category: "momentum",
    formula:
      "RSI = 100 − [100 / (1 + RS)]\nwhere RS = Average Gain over N periods / Average Loss over N periods\nDefault N = 14 periods",
    explanation:
      "RSI compares the magnitude of recent gains to recent losses. When recent gains dominate, RSI approaches 100. When recent losses dominate, RSI approaches 0. The 14-period default means it looks at the last 14 candles on whatever timeframe you're using. A 14-period daily RSI covers roughly 2 trading weeks of momentum.",
    howItWorks:
      "• RSI above 70: traditionally 'overbought' — price has risen quickly and may be due for a pullback.\n• RSI below 30: traditionally 'oversold' — price has fallen quickly and may be due for a bounce.\n• RSI at 50: the neutral midpoint. RSI above 50 generally means bullish momentum; below 50 means bearish momentum.\n• RSI Divergence (most powerful use): When price makes a higher high but RSI makes a lower high (bearish divergence), momentum is weakening despite rising price — often precedes a reversal. When price makes a lower low but RSI makes a higher low (bullish divergence), selling pressure is weakening — often precedes a bounce.\n• In strong trends, RSI can stay overbought (70+) or oversold (30−) for extended periods — this is normal and NOT a reversal signal by itself.",
    whenToUse:
      "• Best in ranging or mildly trending markets to identify turning points.\n• Use divergence setups in any market condition — divergence is the most reliable RSI signal.\n• Avoid using raw 70/30 levels as trade triggers in strong trending markets — price can stay overbought for weeks.\n• Most powerful on higher timeframes (4h, daily, weekly) — 1m and 5m RSI generates too much noise.\n• Combine with support/resistance: RSI below 30 at major support = high-probability long setup.",
    entryStrategy:
      "• Divergence long: Price makes lower low, RSI makes higher low → enter long when RSI turns up or price shows a bullish candle.\n• Divergence short: Price makes higher high, RSI makes lower high → enter short when RSI turns down or price shows a bearish candle.\n• Oversold bounce: RSI drops below 30 and then crosses back above 30 → potential long entry (use at support levels only).\n• Midline cross: RSI crossing above 50 in a recovering market = trend confirmation long signal.",
    exitStrategy:
      "• For momentum trades: exit when RSI reaches the opposite extreme (sell when RSI approaches 70 for trades entered at 30).\n• For trend trades: exit when RSI breaks below 50 from above (for longs), signaling momentum reversal.\n• Divergence trades: exit at the first sign the divergence is resolving (RSI/price beginning to align).",
    riskManagement:
      "• Never use RSI alone — always combine with price action and support/resistance.\n• RSI 'failure swings' (RSI makes a high/low, pulls back, then fails to exceed the prior high/low) are strong reversal signals — use these as confirmation with tighter stops.\n• In crypto bull markets, RSI can stay above 70 for weeks — using 80 as overbought and 20 as oversold can reduce false signals.\n• Position size normally — RSI is a probability tool, not a certainty.",
    limitations:
      "• Whipsaws frequently in choppy/sideways markets — generates false signals.\n• Can stay overbought/oversold for long periods in trending markets.\n• Divergence can persist for several periods before resolving — requires patience and tight risk management.\n• Different assets may need different overbought/oversold thresholds (e.g., high-beta altcoins may need 80/20).",
    defaultParams: { period: 14, overbought: 70, oversold: 30 },
    relatedIndicators: ["macd", "stochastic", "bollinger"],
  },
  {
    id: "macd",
    name: "MACD — Moving Average Convergence Divergence",
    shortDescription:
      "A trend-following momentum indicator that shows the relationship between two exponential moving averages. Combines trend direction with momentum in one tool.",
    category: "momentum",
    formula:
      "MACD Line = EMA(12) − EMA(26)\nSignal Line = EMA(9) of the MACD Line\nHistogram = MACD Line − Signal Line\n\nDefault settings: 12, 26, 9",
    explanation:
      "MACD measures the gap between a fast EMA (12) and a slow EMA (26). When the fast EMA is above the slow EMA, MACD is positive (bullish). When below, it's negative (bearish). The Signal Line (EMA of MACD) smooths the MACD and acts as a trigger. The Histogram shows the distance between MACD and Signal — growing histogram bars show accelerating momentum; shrinking bars show deceleration.",
    howItWorks:
      "• MACD above zero: bullish regime — short-term average above long-term average.\n• MACD below zero: bearish regime.\n• Signal line crossover: MACD crossing above signal = bullish crossover (buy signal). MACD crossing below signal = bearish crossover (sell signal).\n• Zero line crossover: MACD crossing above zero = trend turns bullish. Crossing below = turns bearish.\n• Histogram divergence: Most powerful signal. When price makes a higher high but MACD histogram makes a lower high, momentum is weakening. This often precedes reversals by several periods.\n• Histogram shrinking: momentum decelerating — early warning of potential crossover.",
    whenToUse:
      "• Best for identifying trend direction and momentum strength.\n• Histogram divergence is particularly valuable at major turning points.\n• Zero line crossovers are useful for confirming medium-term trend changes.\n• Signal line crossovers work best when MACD is trending strongly (not flat/sideways near zero).\n• Higher timeframes (4h, daily) produce cleaner signals.\n• Not useful in flat, choppy markets — wait for a trending condition.",
    entryStrategy:
      "• Bullish signal crossover: MACD crosses above Signal Line, especially when below zero — enter long.\n• Bullish zero cross: MACD crosses above zero — stronger trend confirmation, can add to longs.\n• Histogram divergence long: Price at new low, histogram making higher lows — enter when histogram turns positive or price bounces.\n• Combine with price action: Enter a long when a MACD bullish crossover occurs simultaneously with price breaking a key resistance.",
    exitStrategy:
      "• Exit longs when MACD crosses below Signal Line.\n• Exit when histogram begins declining after reaching extreme levels.\n• Bearish zero line cross = strong exit/reversal signal for longs.",
    riskManagement:
      "• MACD lags price — signals occur after the move begins. This is a trend confirmation tool, not a leading indicator.\n• In choppy markets, MACD generates frequent false crossovers. Filter with a 50-period moving average: only take bullish MACD signals when price is above the 50 MA.\n• Never use MACD crossovers in isolation — combine with S/R levels and chart patterns.",
    limitations:
      "• Lagging indicator — by the time a crossover occurs, significant price movement has already happened.\n• Whipsaws frequently in sideways markets.\n• Default 12/26/9 settings may not be optimal for all assets — faster settings (8/17/9) work better in volatile crypto markets.\n• Does not indicate price targets — only direction and momentum.",
    defaultParams: { fastPeriod: 12, slowPeriod: 26, signalPeriod: 9 },
    relatedIndicators: ["rsi", "ema", "stochastic"],
  },
  {
    id: "ema",
    name: "EMA — Exponential Moving Average",
    shortDescription:
      "A moving average that weights recent prices more heavily than older prices. Reacts faster to price changes than SMA and is the most widely used moving average in active trading.",
    category: "trend",
    formula:
      "EMA = Price(today) × Multiplier + EMA(yesterday) × (1 − Multiplier)\nMultiplier = 2 / (N + 1)\nwhere N = number of periods\n\nCommon periods: 9, 20, 50, 100, 200",
    explanation:
      "Because the EMA weights recent prices more heavily, it reacts faster to new price information compared to SMA. This makes it more useful for active trading but slightly more prone to false signals in choppy conditions. The most common EMAs in crypto trading are: EMA 9 (very short-term), EMA 20 (short-term trend), EMA 50 (medium-term trend), EMA 200 (long-term trend / bull-bear divide).",
    howItWorks:
      "• Price above EMA: bullish — trend is up.\n• Price below EMA: bearish — trend is down.\n• EMA crossovers: When a shorter EMA crosses above a longer EMA (Golden Cross — e.g., EMA 20 crossing above EMA 50), it signals a bullish trend change. Death Cross is the opposite.\n• Dynamic support/resistance: In trending markets, EMAs act as dynamic support (in uptrends) and resistance (in downtrends). Price often 'bounces' off the EMA 20 or EMA 50 in a healthy trend.\n• EMA ribbon: Multiple EMAs together show trend alignment. When all EMAs are stacked (9 > 20 > 50 > 200), the trend is strongly aligned.\n• EMA 200 is the key long-term level — price above EMA 200 = structural bull market.",
    whenToUse:
      "• In trending markets: use EMA as dynamic support/resistance for entry on pullbacks.\n• EMA crossovers: use slower pairs (20/50, 50/200) for swing trade signals.\n• For trend direction: use EMA 200 as the overall market regime indicator.\n• Scalping: EMA 9/20 for very short-term signals.\n• Never use a single EMA as an entry signal — always combine with price action.",
    entryStrategy:
      "• EMA bounce in uptrend: Price pulls back to EMA 20 or EMA 50 in an uptrend, shows a bullish candle (hammer, engulfing) → enter long.\n• Golden Cross entry: EMA 20 crosses above EMA 50 → long entry on the next pullback.\n• EMA stack momentum: When price is above EMA 9 > EMA 20 > EMA 50, and all three are rising, the trend is strongly bullish — hold longs until this stack breaks.\n• Price reclaims EMA 200: After being below EMA 200 for extended period, price reclaims it and holds above → major bullish signal.",
    exitStrategy:
      "• Exit longs when price closes below the EMA you're using as support.\n• For trend trades: exit when EMA 20 crosses below EMA 50.\n• Trailing stop using EMA: move stop to just below the EMA 20 as price rises.",
    riskManagement:
      "• In sideways markets, EMA will produce frequent false signals — ensure the market is trending before relying on EMA setups.\n• The slope of the EMA matters: a steeply rising EMA shows strong momentum; a flat EMA shows weak/no trend.\n• Multiple EMA alignment (all sloping same direction) is far more reliable than a single EMA.",
    limitations:
      "• Lagging indicator — formed from past data.\n• In choppy markets, price will whipsaw around the EMA repeatedly, creating false signals.\n• During violent reversals, the EMA won't react fast enough to be useful as a stop.",
    defaultParams: { period: 20 },
    relatedIndicators: ["sma", "macd", "bollinger"],
  },
  {
    id: "sma",
    name: "SMA — Simple Moving Average",
    shortDescription:
      "The plain average of the last N closing prices, updated each period. Slower and smoother than EMA. Best for identifying major trend direction and key support/resistance areas.",
    category: "trend",
    formula:
      "SMA(N) = (Close₁ + Close₂ + ... + CloseN) / N\n\nCommon periods: 20, 50, 100, 200",
    explanation:
      "Unlike EMA, SMA gives equal weight to every price in the lookback period. A 200-day SMA averages the last 200 closing prices equally. This makes it less reactive to sudden price movements but smoother and more representative of the true long-term average. The 50-day and 200-day SMAs are the most closely watched in traditional finance and are widely used as support/resistance levels.",
    howItWorks:
      "• SMA 50 and SMA 200 are the key levels. Price above both = bullish. Below both = bearish.\n• Golden Cross: SMA 50 crosses above SMA 200 — one of the most watched bullish signals in traditional markets.\n• Death Cross: SMA 50 crosses below SMA 200 — bearish signal.\n• SMA 200 = the long-term trend divide. Many institutional traders use this as the bull/bear market line.\n• In crypto: the 200-week SMA has historically been the Bitcoin bear market bottom zone.\n• Price far above SMA 200 = extended/overbought condition. Price testing SMA 200 from above = major support test.",
    whenToUse:
      "• For long-term trend identification and major support/resistance levels.\n• SMA 200 as a filter: only take long trades when price is above SMA 200.\n• Golden/Death Cross for macro trend change signals.\n• Not for short-term scalping — too slow.",
    entryStrategy:
      "• Golden Cross long: SMA 50 crosses above SMA 200 → long on any pullback while both are rising.\n• SMA 200 support bounce: Price tests and holds above SMA 200 with a bullish reversal candle → long entry.\n• Price reclaims SMA 50 after correction: pullback finds support at SMA 50 and holds → long continuation.",
    exitStrategy:
      "• Exit when price closes below SMA 50 for medium-term trades.\n• Exit all longs when Death Cross (SMA50 < SMA200) forms.\n• Move stop up to trail below SMA 20 in strong trends.",
    riskManagement:
      "• SMA crossovers are significantly lagging — the Golden Cross in BTC 2020 came after the bottom, but still produced a massive trade. Use as trend confirmation, not precise entry.\n• Don't fight price when it's far extended from SMA 200 — regression to mean is real but timing is hard.",
    limitations:
      "• Very lagging — significant price moves happen before SMA crossovers.\n• In volatile crypto markets, SMA crossovers can produce whipsaws during consolidation periods.\n• Equal weighting means sudden price spikes affect the SMA less than EMA — may miss important momentum shifts.",
    defaultParams: { period: 50 },
    relatedIndicators: ["ema", "macd", "bollinger"],
  },
  {
    id: "bollinger",
    name: "Bollinger Bands",
    shortDescription:
      "Three bands around price: a 20-period SMA (middle) and upper/lower bands set 2 standard deviations apart. Measures volatility and identifies overbought/oversold conditions in context.",
    category: "volatility",
    formula:
      "Middle Band = SMA(20)\nUpper Band = SMA(20) + (2 × Standard Deviation of last 20 closes)\nLower Band = SMA(20) − (2 × Standard Deviation of last 20 closes)\n\nStatistically: ~95% of price action should fall within the bands",
    explanation:
      "Bollinger Bands expand when volatility increases (bands widen) and contract when volatility decreases (bands squeeze). The bands are based on statistics — under normal market conditions, price touches the upper band ~2.5% of the time and lower band ~2.5% of the time. The squeeze (bands contracting) is one of the most powerful setups in trading — it signals a period of low volatility that typically precedes an explosive move.",
    howItWorks:
      "• Squeeze: Bands narrow significantly — volatility is compressed. A breakout from the squeeze is often explosive in either direction.\n• Upper band touch: Price at or above upper band = stretched/overbought in current volatility context. Not automatically a sell — in strong trends, price can 'walk the band.'\n• Lower band touch: Price at or below lower band = stretched/oversold.\n• Middle band (SMA 20): In uptrends, this is support. In downtrends, this is resistance.\n• Band width: Widening = increasing volatility; narrowing = decreasing volatility.\n• 'Walking the band': In strong trends, price stays near the upper (or lower) band for extended periods — this is continuation, not reversal.",
    whenToUse:
      "• Bollinger Squeeze: Among the best volatility breakout setups available.\n• Upper/lower band bounces in ranging markets: Fade the extremes (short at upper, long at lower) when market is consolidating.\n• Middle band retest: In uptrends, price pulling back to the SMA 20 (middle band) and bouncing is a trend continuation entry.\n• Combine with RSI: Lower band touch + RSI below 30 = high-probability oversold setup in a ranging market.",
    entryStrategy:
      "• Squeeze breakout: Identify a squeeze (bands at their narrowest in 6 months). Enter long on breakout above upper band, short on breakdown below lower band, with volume confirmation.\n• Range mean reversion: Short when price touches upper band + RSI above 70 in a ranging market. Long when price touches lower band + RSI below 30. Do NOT use this in trending markets.\n• Middle band bounce: Price pulls back to SMA 20 (middle band) in an uptrend, shows bullish candle → long entry with stop below the middle band.",
    exitStrategy:
      "• Range trades: Exit when price reaches the opposite band or the middle band.\n• Trend trades: Exit when price closes back inside the bands after walking them, or when price closes below the middle band.",
    riskManagement:
      "• The biggest mistake with Bollinger Bands is treating upper/lower band touches as automatic reversal signals in a trending market — this leads to shorting the strongest part of a trend.\n• Always check the broader trend context before fading the bands.\n• Squeeze breakout direction often follows the direction of the trend before the squeeze formed.",
    limitations:
      "• Can generate false breakout signals on the squeeze in choppy markets.\n• Band touches are not overbought/oversold signals in trending markets.\n• Default 2 standard deviation setting may be too tight for high-volatility assets — consider 2.5 SD for crypto.",
    defaultParams: { period: 20, stdDev: 2 },
    relatedIndicators: ["rsi", "atr", "sma"],
  },
  {
    id: "atr",
    name: "ATR — Average True Range",
    shortDescription:
      "Measures market volatility by calculating the average range of price movement over N periods. Essential for position sizing, stop placement, and understanding current volatility conditions.",
    category: "volatility",
    formula:
      "True Range = max(High − Low, |High − Previous Close|, |Low − Previous Close|)\nATR = Moving Average of True Range over N periods\nDefault N = 14",
    explanation:
      "ATR doesn't indicate direction — only volatility magnitude. A high ATR means price is moving in large ranges (volatile market). A low ATR means price is moving in small ranges (quiet market). The True Range accounts for gaps by also measuring the distance between the current high/low and the previous close — this is critical in crypto where gaps after news events are common.",
    howItWorks:
      "• Rising ATR: Increasing volatility — prices are moving more aggressively.\n• Falling ATR: Decreasing volatility — prices are compressing.\n• ATR relative to price: A $1,000 ATR on a $50,000 asset = 2% daily range. A $1,000 ATR on a $5,000 asset = 20% daily range. Always express as percentage.\n• ATR multiples: Stop losses and profit targets are often expressed as multiples of ATR (e.g., 1.5× ATR stop, 3× ATR target).",
    whenToUse:
      "• Always — ATR should be used in every trade for stop placement.\n• Position sizing: Calculate ATR% to determine appropriate position size based on volatility.\n• Identifying low-volatility setups: when ATR is at multi-month lows, a breakout is approaching (similar to Bollinger Squeeze).\n• Avoid entries when ATR spikes suddenly — this often follows news and price is in a chaotic, unpredictable state.",
    entryStrategy:
      "ATR is not an entry signal — it's a trade management tool. Use it to:\n• Set stops: 1.5–2× ATR below entry for longs in normal conditions.\n• Identify breakout potential: When ATR is at 6-month lows, set alerts for breakout patterns.",
    exitStrategy:
      "• Chandelier Exit (trailing stop): Trail stop at the highest high − (2× ATR). Automatically adjusts to volatility.\n• Profit target: Set at 3–4× ATR above entry for good risk-reward.\n• Exit when ATR spikes 2× its recent average after your entry — volatility regime changed, re-evaluate.",
    riskManagement:
      "• Core use: (ATR / Account Size × Position Size) = Risk per Trade. Keep this consistent.\n• Never set stops tighter than 1× ATR — you'll get stopped out by noise.\n• Increase stops (in ATR multiples) during high-volatility periods (e.g., near major events).",
    limitations:
      "• No directional information — only tells you HOW MUCH price might move, not which way.\n• ATR can spike dramatically after major events, making the historical average temporarily unreliable.\n• Backward-looking — recent ATR doesn't guarantee future volatility.",
    defaultParams: { period: 14 },
    relatedIndicators: ["bollinger", "rsi", "macd"],
  },
  {
    id: "stochastic",
    name: "Stochastic Oscillator",
    shortDescription:
      "A momentum oscillator (0–100) comparing closing price to the high-low range over N periods. Measures where price is within its recent range — identifying overbought/oversold with more precision than RSI.",
    category: "momentum",
    formula:
      "%K = 100 × (Close − Lowest Low(N)) / (Highest High(N) − Lowest Low(N))\n%D = 3-period SMA of %K\n\nDefault: N = 14, overbought = 80, oversold = 20",
    explanation:
      "The Stochastic asks: Where is today's close relative to the price range of the last 14 sessions? A reading of 90 means close is near the top of the 14-period range. A reading of 10 means close is near the bottom. %D is a smoothed version of %K that acts as a signal line. Crossovers between %K and %D generate trade signals.",
    howItWorks:
      "• Above 80: Overbought — price is near the top of its recent range.\n• Below 20: Oversold — price is near the bottom of its recent range.\n• %K crossing above %D: Bullish signal (especially when below 20).\n• %K crossing below %D: Bearish signal (especially when above 80).\n• Divergence: Like RSI, stochastic divergence (price new high, stochastic lower high) is a powerful signal.\n• Stochastic works best in ranging markets and for timing entries within a trend.",
    whenToUse:
      "• In ranging markets: strongest tool for identifying high-probability turning points.\n• Timing entries: When you've identified a setup from a chart pattern, use stochastic to time the entry (wait for oversold + %K/%D crossover).\n• Combine with a trend filter: Only take bullish stochastic signals when price is above EMA 200.\n• Slower settings (14,3,3) for swing trading; faster (5,3,3) for day trading.",
    entryStrategy:
      "• Long setup: Stochastic drops below 20 (oversold), %K crosses above %D from below while both are below 20 → enter long.\n• Short setup: Stochastic rises above 80, %K crosses below %D from above while both above 80 → enter short.\n• Divergence long: Price makes lower low, stochastic makes higher low → enter long on %K/%D crossover.\n• Filter: Only take long signals above EMA 50; only take short signals below EMA 50.",
    exitStrategy:
      "• Exit longs when stochastic reaches above 80 and begins to roll over (%K crosses below %D above 80).\n• Exit shorts when stochastic reaches below 20 and turns up.",
    riskManagement:
      "• Stochastic can stay overbought or oversold for extended periods in trending markets.\n• Never short just because stochastic is above 80 in a bull market — wait for the %K/%D crossover confirmation.\n• Use on higher timeframes (4h, daily) — 1h and lower stochastic generates excessive noise.",
    limitations:
      "• Like RSI, can stay at extreme readings for long periods in trending markets.\n• More prone to whipsaws than RSI in fast-moving markets.\n• Sensitive to the lookback period — different periods give very different readings.",
    defaultParams: { kPeriod: 14, dPeriod: 3, smooth: 3, overbought: 80, oversold: 20 },
    relatedIndicators: ["rsi", "macd", "bollinger"],
  },
  {
    id: "vwap",
    name: "VWAP — Volume-Weighted Average Price",
    shortDescription:
      "The average price weighted by volume. Widely used by institutional traders as a benchmark and dynamic intraday support/resistance. Resets each trading day.",
    category: "volume",
    formula:
      "VWAP = Σ(Typical Price × Volume) / Σ Volume\nTypical Price = (High + Low + Close) / 3\nCalculated cumulatively from market open, reset daily",
    explanation:
      "VWAP represents the 'fair value' of price weighted by how much volume traded at each price level. If price is above VWAP, the average participant is in profit and sentiment is positive. If below VWAP, the average participant is at a loss, which often creates selling pressure. Institutions use VWAP to benchmark order execution — they try to buy below VWAP and sell above.",
    howItWorks:
      "• Price above VWAP: bullish intraday bias — buyers in control.\n• Price below VWAP: bearish intraday bias — sellers in control.\n• VWAP as support/resistance: In trending days, pullbacks to VWAP often find support (uptrend) or resistance (downtrend).\n• VWAP reclaim: Price breaks below VWAP then reclaims it = bullish. Loses VWAP from above = bearish.\n• Multi-day VWAP (MVWAP): Extends the VWAP calculation over multiple days for swing trading context.\n• Anchored VWAP (AVWAP): VWAP anchored to a specific event (earnings, major high/low) — particularly useful in crypto anchored from major highs or lows.",
    whenToUse:
      "• Day trading: VWAP is the most important intraday indicator. Use it as the primary support/resistance.\n• Institutional entry context: Entering near VWAP in the direction of the trend gives the best institutional-level entry.\n• Gap analysis: Price gapping above VWAP and holding = strong intraday trend.\n• Not useful for: longer-term trend analysis (use EMAs for that). VWAP resets daily.",
    entryStrategy:
      "• VWAP bounce long: Price pulls back to VWAP from above in an uptrending day, shows bullish candle → enter long, stop below VWAP.\n• VWAP reclaim: Price dips below VWAP, then quickly reclaims it on volume → long entry at reclaim, stop below the VWAP dip low.\n• Opening Range Breakout (ORB) with VWAP: Price breaks above the opening range high and VWAP is sloping up → strong long setup.",
    exitStrategy:
      "• For long trades, exit when price breaks and closes below VWAP.\n• Trail stops up as VWAP rises throughout the day.\n• Take partial profits at 2× ATR above VWAP, trail remainder.",
    riskManagement:
      "• VWAP is intraday and resets — it's not useful for multi-day positional trades without anchoring.\n• The first test of VWAP from the right side (after a reclaim or rejection) is the highest probability.\n• Avoid trading VWAP in the first 15–30 minutes of a session — price is often noisy around the opening.",
    limitations:
      "• Only applicable to intraday analysis in its standard form (resets daily).\n• Less useful on weekends or during low-liquidity periods in crypto.\n• Doesn't account for market regime — VWAP in a rangebound market vs. a trending day behaves differently.",
    defaultParams: {},
    relatedIndicators: ["obv", "ema", "atr"],
  },
  {
    id: "obv",
    name: "OBV — On-Balance Volume",
    shortDescription:
      "A cumulative volume indicator that adds volume on up-days and subtracts on down-days. Measures buying and selling pressure. When OBV leads price, it signals institutional accumulation or distribution.",
    category: "volume",
    formula:
      "If Close > Previous Close: OBV = Previous OBV + Volume\nIf Close < Previous Close: OBV = Previous OBV − Volume\nIf Close = Previous Close: OBV = Previous OBV",
    explanation:
      "OBV is based on the premise that volume precedes price. If smart money (institutions) is buying, they can't hide their volume. OBV captures this by accumulating volume on up-days and subtracting on down-days, creating a running total. When OBV is making new highs while price is making higher highs — confirmation. When OBV makes new highs while price hasn't yet — accumulation is happening ahead of a price breakout.",
    howItWorks:
      "• OBV confirming price: Both price and OBV making new highs = strong uptrend. Both making new lows = strong downtrend.\n• OBV leading price (most powerful): OBV breaks to new high before price does → accumulation in progress, price breakout likely to follow.\n• OBV divergence: Price makes new high but OBV fails to (or makes a lower high) → distribution in progress, reversal warning.\n• OBV in a downtrend: OBV declining while price declines = confirmation. OBV stabilizing or rising while price still falls = potential bottom forming (smart money buying into weakness).",
    whenToUse:
      "• Confirming breakouts: Before entering a breakout trade, check that OBV is also breaking to new highs — this confirms institutional participation.\n• Spotting accumulation/distribution: Look for OBV divergences at major tops and bottoms.\n• In low-volume markets: When volume is thin, OBV is less reliable.\n• Best on daily and weekly charts for swing and position trades.",
    entryStrategy:
      "• OBV breakout confirmation: Price breaks resistance AND OBV breaks to new highs simultaneously → high-conviction long entry.\n• OBV accumulation setup: Price in a flat range but OBV quietly trending upward → accumulation likely, prepare for breakout in direction of OBV trend.\n• OBV divergence reversal: Price at new high, OBV at lower high → warning, reduce long exposure or tighten stops.",
    exitStrategy:
      "• Exit longs when OBV diverges negatively (fails to confirm price new highs).\n• Exit when OBV breaks its uptrend line while price is still near highs — distribution signal.\n• Use OBV alongside price action for exit confirmation — don't rely on OBV alone.",
    riskManagement:
      "• OBV is a confirmation and divergence tool — don't use it as a primary entry trigger.\n• OBV is cumulative and its absolute level is meaningless — only the trend and divergences matter.\n• In crypto, OBV can be affected by exchange differences — use consistent exchange data.",
    limitations:
      "• Large one-time volume events (exchange listings, massive liquidations) can distort OBV for extended periods.\n• OBV doesn't distinguish between buyer-initiated and seller-initiated volume.\n• Absolute OBV values are arbitrary — only trends and divergences are actionable.",
    defaultParams: {},
    relatedIndicators: ["vwap", "macd", "rsi"],
  },
];

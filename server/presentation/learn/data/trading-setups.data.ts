export interface TradingSetup {
  id: string;
  name: string;
  category: "breakout" | "pullback" | "reversal" | "continuation" | "liquidity";
  bias: "bullish" | "bearish" | "both";
  difficulty: "beginner" | "intermediate" | "advanced";
  timeframes: string[];
  shortDescription: string;
  marketCondition: string;
  setupRules: string;
  entryTrigger: string;
  stopLossPlacement: string;
  profitTargets: string;
  riskReward: string;
  filters: string;
  commonMistakes: string;
  proTip: string;
  example: string;
}

export const TRADING_SETUPS: TradingSetup[] = [
  {
    id: "breakout-resistance",
    name: "Resistance Breakout",
    category: "breakout",
    bias: "bullish",
    difficulty: "beginner",
    timeframes: ["1H", "4H", "Daily"],
    shortDescription:
      "Price consolidates below a clear horizontal resistance, then breaks above with volume expansion — signaling institutional accumulation and buyer dominance.",
    marketCondition:
      "Best in trending or recovering markets. Avoid in choppy, low-volatility environments where breakouts constantly fail and reverse.",
    setupRules:
      "1. Identify a clear horizontal resistance tested 2+ times.\n2. Price consolidates near the resistance for at least 3–5 candles (compression).\n3. Volume should be declining during consolidation (low-energy coil).\n4. Higher timeframe trend is bullish or neutral.\n5. No major news or event risk during the setup.",
    entryTrigger:
      "Enter on the candle close above resistance. Aggressive entry: breakout candle body close. Conservative entry: wait for a retest of the broken resistance as support on the next candle.",
    stopLossPlacement:
      "Below the consolidation zone low. If price re-enters the range, the breakout has failed. Stop at -0.5% to -1.5% below resistance depending on asset volatility.",
    profitTargets:
      "T1: Measured move = height of the consolidation range projected upward.\nT2: Next significant resistance level.\nT3: 1.618 Fibonacci extension from the breakout base.",
    riskReward: "Minimum 1:2. Best setups offer 1:3 to 1:5.",
    filters:
      "• Volume spike on breakout candle (≥1.5× average volume is ideal)\n• RSI crossing 50 from below on the same candle\n• No immediate overhead resistance within 1% of entry\n• Daily timeframe trend is bullish",
    commonMistakes:
      "• Chasing breakouts that already extended 2–3% from the level\n• Ignoring volume — a low-volume breakout is almost always a fake\n• Placing stops too tight inside the range\n• Trading breakouts against the higher-timeframe trend",
    proTip:
      "The best breakouts retest the broken resistance within 1–3 candles, offering a second, lower-risk entry with a tighter stop. If you miss the initial breakout, wait for the retest rather than chasing.",
    example:
      "BTC/USDT 4H chart: Price tested $30,000 resistance 3 times over 2 weeks. Volume declined each test. On the 4th approach, a bullish engulfing candle closed above $30,000 with 2× average volume. Entry: $30,100 close. Stop: $29,200 (below range low). T1: $31,800 (range height = $1,700 projected up).",
  },
  {
    id: "ema-pullback",
    name: "EMA Pullback",
    category: "pullback",
    bias: "both",
    difficulty: "beginner",
    timeframes: ["15M", "1H", "4H"],
    shortDescription:
      "In a trending market, price pulls back to the 20 or 50 EMA and then resumes the trend. One of the highest-probability, lowest-risk setups in technical trading.",
    marketCondition:
      "Requires a clear trend: price consistently above EMAs for bullish, below for bearish. EMAs should be fanned out (20 EMA above 50 EMA above 200 EMA for uptrend).",
    setupRules:
      "1. Identify an established trend (3+ higher highs/higher lows for bullish).\n2. Price has pulled back from the most recent swing high.\n3. Price is approaching or touching the 20 EMA or 50 EMA.\n4. The EMAs are still sloping in the trend direction.\n5. RSI has cooled off from overbought (above 70) and is between 40–60 on the pullback.",
    entryTrigger:
      "Wait for a bullish confirmation candle at the EMA: pin bar, bullish engulfing, or inside bar breakout in the trend direction. Enter on the close of the confirmation candle.",
    stopLossPlacement:
      "Below the most recent swing low (for longs), or below the 50 EMA if the pullback reaches it. Never place the stop below both the 20 EMA and 50 EMA simultaneously — that's too much risk.",
    profitTargets:
      "T1: Most recent swing high.\nT2: Previous measured move length projected from entry.\nT3: Trail stop below each new higher low as trend continues.",
    riskReward: "Typical 1:2 to 1:4. Excellent setup for trailing stops.",
    filters:
      "• Higher timeframe (4H or Daily) trend aligned\n• EMA slope still positive (not flattening)\n• Volume declining on the pullback, expanding on the bounce\n• Price not approaching a major resistance within 1R of entry",
    commonMistakes:
      "• Entering before confirmation candle (EMA can act as a magnet and price can slice straight through)\n• Trading when EMAs are flat or crossing — only works in a trend\n• Setting T1 too close, killing the R:R\n• Doubling down when price breaks the EMA instead of exiting",
    proTip:
      "The '3-candle pullback rule': the cleanest EMA pullbacks retrace for exactly 3 candles before reversing. If a pullback extends to 6+ candles, the trend may be weakening — reduce position size or skip the trade.",
    example:
      "ETH/USDT 1H: Uptrend with 20 EMA > 50 EMA > 200 EMA all sloping up. Price ran from $2,000 to $2,200, then pulled back to the 20 EMA at $2,120 over 3 candles. A bullish engulfing formed at the EMA. Entry: $2,135. Stop: $2,075 (below swing low). T1: $2,200 (previous high). T2: $2,280 (measured move).",
  },
  {
    id: "liquidity-sweep",
    name: "Liquidity Sweep Reversal",
    category: "liquidity",
    bias: "both",
    difficulty: "advanced",
    timeframes: ["15M", "1H", "4H"],
    shortDescription:
      "Smart money sweeps obvious stop-loss levels (below swing lows / above swing highs) to collect liquidity, then reverses sharply. Trading the reversal after the sweep is one of the highest-edge setups.",
    marketCondition:
      "Most effective at major support/resistance zones, session highs/lows (Asian session low for NY session sweeps), and obvious swing points where retail stops cluster.",
    setupRules:
      "1. Identify a clear swing low or high with obvious stop placement (retail liquidity pool).\n2. Price approaches and briefly breaks below the swing low (or above swing high).\n3. The break is shallow and fast (wick, not a full candle body close through).\n4. Price immediately reverses back inside the range.\n5. Look for a displacement move (strong engulfing candle) in the opposite direction.",
    entryTrigger:
      "Enter after the sweep candle closes back inside the range. The best entry is on the first candle that closes convincingly back above (or below for shorts) the swept level. Optional: wait for a small consolidation and micro-breakout in the reversal direction.",
    stopLossPlacement:
      "Just beyond the sweep wick — if price sweeps that level again and closes beyond it, the setup has failed. Stop is very tight (0.5–1%) because the invalidation is precise.",
    profitTargets:
      "T1: Previous swing high (for long after low sweep).\nT2: The opposing liquidity pool (opposite side swing points).\nT3: Daily or weekly open/close levels.",
    riskReward: "1:3 to 1:8 — the tight stop makes this setup exceptional on R:R.",
    filters:
      "• Higher timeframe bias aligned with the reversal direction\n• The swept level was a 'clean' obvious level (more retail stops = more liquidity = bigger reversal)\n• Session timing (NY open sweeps of Asian session lows are textbook)\n• Volume spike during the sweep, then immediate reversal",
    commonMistakes:
      "• Entering during the sweep (trying to catch the exact low) — wait for the reversal confirmation\n• Treating every wick below support as a sweep — needs context (accumulation phase, session timing)\n• Placing stops too far from the sweep wick\n• Not taking T1 when reached",
    proTip:
      "The most powerful sweeps happen right at the open of the New York session (2:30 PM UTC). Market makers sweep the Asian session's obvious lows/highs to fill their orders before reversing. Trade from 2:30–4:00 PM UTC daily for the highest-quality sweeps.",
    example:
      "BTC 15M: Asian session accumulated between $43,200–$43,800. NY open at 2:30 UTC. Price wicked below $43,200 to $43,080 (1-minute candle), then immediately closed back above $43,200 with a strong bullish engulfing on the 15M. Entry: $43,250. Stop: $43,050 (below wick). T1: $43,800 (range high). T2: $44,200 (daily open). R:R = 1:2.75.",
  },
  {
    id: "opening-range-breakout",
    name: "Opening Range Breakout (ORB)",
    category: "breakout",
    bias: "both",
    difficulty: "intermediate",
    timeframes: ["5M", "15M"],
    shortDescription:
      "The first 15–30 minutes of the NY session establish a range. A decisive breakout above/below that range with volume signals the day's directional bias.",
    marketCondition:
      "Best on trending days (high-volatility news days, Monday opens, monthly close/open). Avoid on low-volatility Fridays or ahead of major news events where range is likely to expand unpredictably.",
    setupRules:
      "1. Note the high and low of the first 15 minutes (or 30 minutes) of the NY session (2:30–2:45 PM UTC).\n2. Draw these as your Opening Range High (ORH) and Opening Range Low (ORL).\n3. Wait for price to break decisively above ORH or below ORL.\n4. The breakout candle should be larger than the average candle size.\n5. Volume must be above average.",
    entryTrigger:
      "Enter on the close of the breakout candle (15M or 5M close). Do not enter on the candle body mid-way — wait for the close to confirm direction.",
    stopLossPlacement:
      "Midpoint of the opening range (ORH+ORL)/2. If price breaks up through ORH and then falls back to the midpoint, the setup is failing. Stop at midpoint keeps risk defined.",
    profitTargets:
      "T1: 1× the opening range height projected from the breakout level.\nT2: 2× the opening range height.\nT3: Previous day's high/low (for bullish/bearish breakouts respectively).",
    riskReward: "1:2 minimum. 1:3 achievable on strong trending days.",
    filters:
      "• Pre-market trend aligns with breakout direction\n• No major macro news in the next 2 hours\n• Volume on breakout candle ≥ 1.5× opening range average volume\n• Opening range is not excessively wide (narrow = better setup)",
    commonMistakes:
      "• Trading the ORB on low-volatility, range-bound days\n• Entering mid-candle instead of on close\n• Using too wide an opening range (1H ORB has low edge)\n• Missing the session — this only works in the first 2 hours of NY session",
    proTip:
      "If the first candle after the opening range is an inside bar (entire body within the range), the subsequent breakout of THAT inside bar is an extremely high-probability setup — double confirmation.",
    example:
      "BTC 15M: NY open at 2:30 PM UTC. First two 15M candles form a range: ORH $45,200, ORL $44,800 (range = $400). Third candle closes at $45,350 (above ORH) with 2× average volume. Entry: $45,350. Stop: $45,000 (midpoint). T1: $45,600 (1× range). T2: $46,000 (2× range). R:R = 1:2.5.",
  },
  {
    id: "vwap-reclaim",
    name: "VWAP Reclaim",
    category: "reversal",
    bias: "both",
    difficulty: "intermediate",
    timeframes: ["5M", "15M", "1H"],
    shortDescription:
      "Price drops below VWAP (or rallies above for shorts), finds support (resistance), then reclaims VWAP with conviction. Institutions use VWAP as a benchmark — a clean reclaim signals institutional buying.",
    marketCondition:
      "Intraday setup. Works best during active trading sessions (NY, London). VWAP must be clearly defined (high-volume asset, active session). Avoid on thin or low-volume periods.",
    setupRules:
      "1. Price is below VWAP (for long setup).\n2. Price tests a support level while below VWAP.\n3. A strong bullish candle pushes price back above VWAP.\n4. Price consolidates just above VWAP for 1–3 candles (testing as new support).\n5. Another bullish candle continues the move.",
    entryTrigger:
      "Two options:\n• Aggressive: Enter on the first close back above VWAP.\n• Conservative: Enter on the first pullback to VWAP after the reclaim — better R:R, slightly lower win rate.",
    stopLossPlacement:
      "Below the low of the consolidation that occurred below VWAP. If price falls back below VWAP and the prior support, the reclaim has failed.",
    profitTargets:
      "T1: Daily VWAP +0.5 standard deviation band.\nT2: Daily VWAP +1 standard deviation band.\nT3: Session high.",
    riskReward: "1:2 to 1:3 on aggressive entry. 1:3 to 1:4 on conservative entry.",
    filters:
      "• Volume on reclaim candle > average (institutions stepping in)\n• RSI crossing 50 from below\n• Reclaim happening during active session hours (not pre/post market)\n• Price held a recognizable support level before reclaim",
    commonMistakes:
      "• Confusing a temporary blip above VWAP with a real reclaim — look for 2+ closes\n• Using VWAP reclaim on low-volume assets where VWAP is unreliable\n• Ignoring daily VWAP on intraday trades — both matter\n• Trading against a strongly trending VWAP (sloping sharply down in a downtrend)",
    proTip:
      "VWAP reclaims are most powerful when they occur simultaneously with a key technical level reclaim (e.g., price reclaims both the $45,000 support AND VWAP at the same level). Confluence makes the setup institutional-grade.",
    example:
      "ETH 15M: Price dropped below VWAP ($2,150) to $2,110, then bounced. Strong bullish candle closed at $2,155 (above VWAP). Next candle pulled back to $2,148 (VWAP retest). Entry: $2,150. Stop: $2,108 (below the pre-reclaim low). T1: $2,180. T2: $2,210. R:R = 1:2.",
  },
  {
    id: "double-bottom",
    name: "Double Bottom Reversal",
    category: "reversal",
    bias: "bullish",
    difficulty: "beginner",
    timeframes: ["1H", "4H", "Daily"],
    shortDescription:
      "Price tests a support level twice, failing to break lower both times. The second test with declining volume and bullish divergence signals exhausted sellers and a high-probability reversal.",
    marketCondition:
      "Best after a sustained downtrend. The two lows must be at approximately the same price level (within 1–2%). A higher second low (W bottom variant) is even more bullish.",
    setupRules:
      "1. Prior downtrend with a clear first low (Bottom 1).\n2. Price bounces to a middle peak (the neckline).\n3. Price falls again but stops at approximately the same level (Bottom 2) — volume on Bottom 2 should be lower than Bottom 1.\n4. RSI shows bullish divergence: lower or equal price, but RSI makes a higher low.\n5. Price breaks above the neckline to confirm the pattern.",
    entryTrigger:
      "Two approaches:\n• Aggressive: Enter at Bottom 2 when a bullish reversal candle forms (higher risk, better price).\n• Conservative: Enter on the neckline breakout confirmation close (lower risk, confirmed reversal).",
    stopLossPlacement:
      "Below Bottom 1 and Bottom 2 (whichever is lower). A break of both lows completely invalidates the pattern.",
    profitTargets:
      "T1: Neckline + 50% of the pattern height.\nT2: Neckline + 100% of the pattern height (full measured move).\nT3: Previous significant resistance before the downtrend began.",
    riskReward: "Conservative entry: 1:2 to 1:3. Aggressive entry: 1:4 to 1:6.",
    filters:
      "• RSI bullish divergence between the two bottoms (strongest filter)\n• Volume declining on the second bottom (sellers running out)\n• Neckline is a clean, previously tested resistance\n• Higher timeframe not in a strong downtrend",
    commonMistakes:
      "• Entering too early at Bottom 2 without divergence confirmation\n• Treating any two nearby lows as a valid pattern — the lows must be at the same structural level\n• Setting stops too tight (below entry, not below the pattern)\n• Ignoring the higher timeframe trend direction",
    proTip:
      "The best double bottoms have exactly 3 candles between the two lows on the traded timeframe (tight, compressed pattern). Wide, messy double bottoms with 20+ candles between lows have much lower follow-through.",
    example:
      "BTC Daily: Bottom 1 at $25,000 (RSI 28). Price bounced to $28,500 (neckline). Bottom 2 at $25,200 (RSI 35 — divergence). Volume on Bottom 2 was 40% lower than Bottom 1. Entry (neckline break): $28,600. Stop: $24,800 (below both bottoms). T1: $30,400. T2: $32,200. R:R = 1:3.2.",
  },
];

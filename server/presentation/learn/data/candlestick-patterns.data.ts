import type { PatternContent } from "@/domain/market/pattern.types";

export const CANDLESTICK_PATTERNS: PatternContent[] = [
  {
    id: "doji",
    name: "Doji",
    type: "candlestick",
    bias: "neutral",
    reliability: "medium",
    shortDescription:
      "A single candle where open and close are virtually equal, forming a cross shape. Signals market indecision and a potential trend reversal.",
    psychology:
      "During the session, bulls and bears fought aggressively — price moved significantly in both directions — but neither side won. The candle closed almost exactly where it opened. This equilibrium signals exhaustion in the prevailing trend. Buyers who drove a rally are no longer strong enough to push higher; sellers who fueled a decline have lost momentum. The market is at a decision point.",
    detectionRules:
      "1. The candle body (difference between open and close) is very small — ideally less than 5% of the total candle range.\n2. Both upper and lower wicks exist, indicating price rejection in both directions.\n3. Context matters: a Doji at the top of an uptrend is far more significant than one in sideways price action.\n4. A Long-Legged Doji has extended wicks on both sides, showing extreme indecision. A Gravestone Doji has a long upper wick and no lower wick (bearish). A Dragonfly Doji has a long lower wick and no upper wick (bullish).",
    entryConfirmation:
      "Never trade a Doji in isolation. Wait for the next candle to confirm direction:\n• Bearish confirmation: next candle opens below the Doji low and closes red — enter short.\n• Bullish confirmation: next candle opens above the Doji high and closes green — enter long.\n• Additional confirmation: declining volume on the Doji, RSI showing overbought/oversold, or price at a key support/resistance level significantly increases reliability.",
    stopLoss:
      "Place stop loss beyond the opposite extreme of the Doji:\n• For bearish reversal: stop above the Doji's high + a small buffer (0.3–0.5%).\n• For bullish reversal: stop below the Doji's low − buffer.\nIf the Doji has very long wicks, the stop may be wide — reduce position size to keep risk consistent.",
    profitTarget:
      "Use a minimum 1:1.5 risk-reward ratio. Target the nearest significant support level (for shorts) or resistance level (for longs). In a strong trend, a Doji may only produce a brief pullback — don't expect a full trend reversal unless supported by other signals. Partial profit-taking at 1:1 and trail the rest is a solid approach.",
    exampleDescription:
      "BTC is in a strong uptrend, reaching $70,000. A Doji forms on the 4h chart at this round number (a natural resistance). Volume on the Doji is lower than the previous bullish candles. The next 4h candle opens and closes red, confirming the reversal. A short entry near the confirmation candle's open with a stop above the Doji high targets the previous support at $66,500.",
    relatedPatterns: ["spinning-top", "hanging-man", "shooting-star"],
  },
  {
    id: "hammer",
    name: "Hammer",
    type: "candlestick",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "A bullish reversal candle at the bottom of a downtrend with a small body at the top and a long lower wick — at least 2× the body length.",
    psychology:
      "Price opened, then sellers pushed it significantly lower during the session. But buyers stepped in with force and drove price back up, closing near the open or higher. The long lower wick is the 'hammer handle' — it shows buyers absorbed all selling pressure and then some. This shift in control from sellers to buyers, especially after a prolonged decline, signals a potential bottom.",
    detectionRules:
      "1. Must appear after a downtrend (at least 3–5 declining candles).\n2. Lower wick is at least 2× the length of the body.\n3. Little or no upper wick (upper wick should be less than 20% of the body length).\n4. The body can be bullish (green) or bearish (red) — a green body is slightly more bullish.\n5. The candle should appear at or near a support level for highest reliability.",
    entryConfirmation:
      "• Primary: Wait for the next candle to close bullish (green) above the Hammer's close — this confirms buyer control.\n• Volume: High volume on the Hammer strengthens the signal significantly.\n• Indicators: RSI below 30 (oversold) + Hammer = strong setup. MACD showing bullish divergence adds conviction.\n• Support confluence: Hammer forming on a key support zone, trendline, or Fibonacci retracement level is a high-probability setup.",
    stopLoss:
      "Place stop below the Hammer's low with a 0.3–0.5% buffer. This is a logical invalidation point — if price breaks below the Hammer low, buyers have lost control and the pattern has failed. Adjust position size so this stop represents no more than 1–2% of your account.",
    profitTarget:
      "Minimum target: previous swing high or the next significant resistance level. Measure the distance from stop to entry (1R) and target at least 1.5R–2R. In strong reversals, price often returns to the origin of the downtrend — this becomes the maximum target. Trail stop to breakeven once 1R is achieved.",
    exampleDescription:
      "ETH drops from $3,500 to $2,800 over 6 sessions. A Hammer forms on the daily chart at $2,800 — a prior support level. The lower wick extends to $2,720, the body sits between $2,790 and $2,800. Volume is 40% above the 10-day average. The next day opens at $2,810 and closes at $2,870 — confirmation. Long entry at $2,870, stop at $2,710 (below Hammer low), target $3,100.",
    relatedPatterns: ["inverted-hammer", "bullish-engulfing", "morning-star"],
  },
  {
    id: "inverted-hammer",
    name: "Inverted Hammer",
    type: "candlestick",
    bias: "bullish",
    reliability: "medium",
    shortDescription:
      "Appears at the bottom of a downtrend with a small body at the bottom and a long upper wick. Signals potential bullish reversal but requires strong confirmation.",
    psychology:
      "During the session, buyers attempted to push price significantly higher (hence the long upper wick), but sellers pushed it back down near the open. While this may seem bearish, in the context of a downtrend it shows buyers are beginning to fight back. The failure of sellers to push price to new lows despite the intraday rejection suggests selling momentum is weakening. Buyers are testing the waters — if the next session confirms, a reversal may follow.",
    detectionRules:
      "1. Appears after a downtrend.\n2. Upper wick is at least 2× the body length.\n3. Little or no lower wick.\n4. Body is small and located at the lower end of the candle range.\n5. Less reliable than a Hammer — requires stronger confirmation before entry.",
    entryConfirmation:
      "• The next candle must be a strong bullish candle that gaps up or opens above the Inverted Hammer's body and closes clearly higher — this is non-negotiable.\n• High volume on the confirmation candle is essential.\n• RSI below 35 adds weight.\n• Without confirmation, treat the Inverted Hammer as noise.",
    stopLoss:
      "Stop below the low of the Inverted Hammer. Since the body is small, the stop may be tight — but remember price tried to go lower and was rejected. A breach of that low invalidates the setup.",
    profitTarget:
      "Target the most recent swing high or major resistance. Because confirmation requires waiting for the next candle, the entry is slightly higher than with a Hammer — account for this in your risk-reward calculation. Minimum 1.5R.",
    exampleDescription:
      "SOL drops 15% over a week. An Inverted Hammer forms near a prior support zone with a body at $140, upper wick extending to $147. The following session opens at $142, rallies through the day, and closes at $151 on heavy volume. Long entry on confirmation candle close, stop at $138, target $162.",
    relatedPatterns: ["hammer", "morning-star", "doji"],
  },
  {
    id: "hanging-man",
    name: "Hanging Man",
    type: "candlestick",
    bias: "bearish",
    reliability: "medium",
    shortDescription:
      "Visually identical to a Hammer but appears at the top of an uptrend. The long lower wick shows sellers are beginning to challenge buyers — a warning sign.",
    psychology:
      "Price opened and buyers initially held control. But during the session, sellers pushed price far below the open. Buyers managed to recover most of the loss, but the fact that sellers could push price that far lower for the first time in a while is a warning. The uptrend may be losing steam. It's not a confirmed reversal — just a yellow flag that bears are waking up.",
    detectionRules:
      "1. Must appear after a clear uptrend (3+ bullish sessions).\n2. Lower wick at least 2× the body length.\n3. Small body at the upper end of the range.\n4. Little or no upper wick.\n5. A red (bearish) body is more significant than a green one.",
    entryConfirmation:
      "• The next candle must close below the Hanging Man's low — this is the bearish confirmation.\n• Ideal: confirmation candle is a strong bearish candle on above-average volume.\n• RSI overbought (above 70) + Hanging Man near resistance = high-probability setup.\n• Never short just on the Hanging Man — the confirmation is critical.",
    stopLoss:
      "Stop above the high of the Hanging Man. If price pushes to new highs above the Hanging Man, buyers have reasserted control and the bearish signal is invalidated.",
    profitTarget:
      "Target the nearest support level or prior consolidation zone. Use a 1.5R–2R minimum ratio. The Hanging Man often precedes a minor pullback rather than a full trend reversal — manage expectations accordingly.",
    exampleDescription:
      "BNB has rallied from $300 to $420 in 8 sessions. A Hanging Man forms at $420 near a prior resistance zone. The next session opens slightly higher but reverses sharply, closing at $408. Short entry at $408, stop at $427 (above Hanging Man high), first target $390.",
    relatedPatterns: ["shooting-star", "bearish-engulfing", "evening-star"],
  },
  {
    id: "shooting-star",
    name: "Shooting Star",
    type: "candlestick",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "Appears at the top of an uptrend with a small body at the bottom and a long upper wick. Sellers rejected the intraday high aggressively — a strong bearish reversal signal.",
    psychology:
      "Price opened and buyers immediately pushed aggressively higher (the long upper wick). But sellers overwhelmed them completely, driving price back to close near the open or lower. This aggressive intraday rejection by sellers at elevated prices sends a clear message: the market is not willing to accept higher prices. Bulls are exhausted; bears are in control by session close.",
    detectionRules:
      "1. Appears after an uptrend.\n2. Upper wick is at least 2× the body length.\n3. Little or no lower wick (lower wick less than 10% of candle range).\n4. Body is at the lower end of the candle — the smaller and lower the body, the stronger the signal.\n5. A gap up on open that then fails is the most powerful form.",
    entryConfirmation:
      "• Confirmation: next candle opens below the Shooting Star's body and closes red.\n• Volume: high volume on the Shooting Star itself (not just the next candle) is a strong signal — it shows sellers stepped in with force.\n• RSI overbought + Shooting Star near resistance = premium setup.\n• Bollinger Band upper band touch adds confluence.",
    stopLoss:
      "Stop above the high of the Shooting Star. This is the key level — if price trades above the wick high, the rejection has been absorbed and the bearish signal is void.",
    profitTarget:
      "Target previous support levels. The initial measured move target is the distance from the Shooting Star high to low projected downward from the close. Trail stop as price declines. In crypto, Shooting Stars at all-time highs or major round numbers (e.g., $100K BTC) can precede significant corrections.",
    exampleDescription:
      "ADA reaches $0.85 after a 3-week rally. A Shooting Star forms — opens at $0.83, spikes to $0.91 (long upper wick), closes back at $0.84. Volume is 2× the 10-session average. The next session opens at $0.82 and closes at $0.79. Short at $0.82 confirmation, stop at $0.92, target $0.72.",
    relatedPatterns: ["hanging-man", "evening-star", "bearish-engulfing", "dark-cloud-cover"],
  },
  {
    id: "bullish-engulfing",
    name: "Bullish Engulfing",
    type: "candlestick",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "A two-candle pattern where a large green candle completely engulfs the previous red candle. One of the most reliable bullish reversal signals in technical analysis.",
    psychology:
      "The first candle (red) continues the downtrend — bears are in control. But on the second candle, buyers open below the previous close (gap down or equal) and drive price so forcefully that the candle not only erases the previous session's losses but closes above the prior candle's open. This represents a complete takeover of sentiment in a single session. The more the second candle exceeds the first, the stronger the signal.",
    detectionRules:
      "1. Appears after a downtrend or at the low of a pullback.\n2. First candle: bearish (red), part of the existing downtrend.\n3. Second candle: bullish (green), opens at or below the first candle's close, closes at or above the first candle's open.\n4. The second candle's body completely engulfs the first candle's body (wicks don't need to be engulfed).\n5. The bigger the second candle relative to the first, the stronger the reversal signal.",
    entryConfirmation:
      "• Entry on the close of the engulfing candle or the open of the next candle.\n• Volume must be significantly higher on the engulfing candle — 1.5–2× average is ideal.\n• Location: Bullish Engulfing at a key support level, moving average, or Fibonacci retracement dramatically increases probability.\n• RSI in oversold territory (below 40) adds conviction.\n• In crypto, this pattern on high-timeframe charts (4h, daily) is far more reliable than on 1m or 5m.",
    stopLoss:
      "Stop below the low of the engulfing candle (or the two-candle pattern's low, whichever is lower). A breach of this level means the pattern has failed completely.",
    profitTarget:
      "Target the most recent swing high. Measure the pattern height (high of engulfing − low of engulfing) and project upward for a measured move. Minimum 1.5R ratio. Strong Bullish Engulfing patterns at major support often precede multi-session rallies.",
    exampleDescription:
      "BTC pulls back from $68K to $62K. On the 4h chart, a red candle closes at $62,200. The next 4h candle opens at $62,100, buyers surge through the session, closing at $64,800 — completely engulfing the previous red candle. Volume is 3× the prior candle. Long at $64,800 close, stop at $61,500, target $68,000.",
    relatedPatterns: ["hammer", "morning-star", "piercing-line", "three-white-soldiers"],
  },
  {
    id: "bearish-engulfing",
    name: "Bearish Engulfing",
    type: "candlestick",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "A two-candle reversal at the top of an uptrend where a large red candle completely engulfs the prior green candle. Strong signal that sellers have taken control.",
    psychology:
      "Mirror image of the Bullish Engulfing but at highs. The first green candle shows the trend is still intact. On the second candle, sellers open above the prior close and drive price so aggressively downward that the entire prior session's gains are erased and the candle closes below the prior candle's open. The magnitude of this reversal in a single session demonstrates decisive shift in supply-demand dynamics.",
    detectionRules:
      "1. Appears after an uptrend or at the high of a rally.\n2. First candle: bullish (green).\n3. Second candle: bearish (red), opens at or above the first candle's close, closes at or below the first candle's open.\n4. The red body completely engulfs the green body.\n5. Gap up on the open of the second candle followed by a decisive close at lows is the most powerful variant.",
    entryConfirmation:
      "• Short entry on the close of the bearish engulfing candle or next candle's open.\n• High volume on the engulfing candle is essential.\n• Bearish Engulfing at resistance, upper Bollinger Band, or overbought RSI (above 70) is a premium setup.\n• Look for it after extended moves without pullbacks — exhaustion moves.",
    stopLoss:
      "Stop above the high of the bearish engulfing candle. A new high above this level invalidates the pattern.",
    profitTarget:
      "Target prior support levels. Use measured move: height of pattern projected downward. Trail stop as price declines to lock in profits.",
    exampleDescription:
      "ETH rallies from $2,800 to $3,500 over 10 days. At resistance near $3,500, a green candle closes at $3,490. The next session gaps up to $3,510, immediately sells off hard, closing at $3,340 — engulfing the prior candle completely. Volume 2.5× average. Short at $3,340, stop $3,520, target $3,100.",
    relatedPatterns: ["shooting-star", "evening-star", "dark-cloud-cover", "three-black-crows"],
  },
  {
    id: "morning-star",
    name: "Morning Star",
    type: "candlestick",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "A three-candle reversal pattern at the bottom of a downtrend: a large red candle, a small indecision candle (the 'star'), and a large green candle. High reliability bullish signal.",
    psychology:
      "Candle 1 (large red): Bears are fully in control, continuing the downtrend decisively. Candle 2 (small body / star): The market gaps down on open but neither bulls nor bears can dominate — indecision and exhaustion of sellers. Candle 3 (large green): Bulls take over completely, opening higher and driving price to recover most or all of candle 1's losses. This three-act story — bear dominance, indecision, bull takeover — tells a clear narrative of trend transition.",
    detectionRules:
      "1. Appears after a clear downtrend.\n2. Candle 1: Large bearish candle consistent with the downtrend.\n3. Candle 2: Small body (Doji, Spinning Top, or any small-bodied candle) that gaps down from candle 1. The star's body should be below the first candle's body.\n4. Candle 3: Large bullish candle that gaps up from the star and closes at least 50% into candle 1's body (ideally more).\n5. The deeper the third candle penetrates candle 1, the stronger the reversal.",
    entryConfirmation:
      "• Entry on close of the third candle (confirmation is built in).\n• Volume pattern: candle 1 normal-to-high, candle 2 low (exhaustion), candle 3 high (buying surge) — this volume story is the ideal.\n• Appearing at a major support level or Fibonacci retracement significantly improves reliability.\n• RSI divergence on candle 1 or 2 (price making lower lows while RSI makes higher lows) is a powerful additional signal.",
    stopLoss:
      "Stop below the low of the pattern (lowest wick of all three candles, typically the star). This is a wide stop given the 3-candle pattern — size down accordingly.",
    profitTarget:
      "Minimum target: 50% retracement of the prior downswing. Full target: the origin of the downtrend. Because this is a high-reliability pattern, holding for larger moves is warranted when supported by higher-timeframe context.",
    exampleDescription:
      "LINK drops from $18 to $13 over 2 weeks. Day 1: Large red candle closes at $13.20. Day 2: Doji with tiny body at $12.90 — sellers stall. Day 3: Strong green candle closes at $14.80, recovering over 60% of day 1's losses. Volume: Day 3 is 3× Day 2. Long on Day 3 close at $14.80, stop at $12.60, target $17.00.",
    relatedPatterns: ["hammer", "bullish-engulfing", "inverted-hammer", "three-white-soldiers"],
  },
  {
    id: "evening-star",
    name: "Evening Star",
    type: "candlestick",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "Three-candle top reversal: a large green candle, a small star, then a large red candle. The bearish counterpart of the Morning Star — equally reliable.",
    psychology:
      "Candle 1 (large green): Bulls dominate, extending the uptrend. Candle 2 (star): Market gaps up but neither side controls — bulls are losing steam, sellers are testing. Candle 3 (large red): Bears seize control, driving price back down through the prior gains. The progression from bull dominance to indecision to bear dominance captures a textbook trend reversal at the top.",
    detectionRules:
      "1. Appears after a clear uptrend.\n2. Candle 1: Large bullish candle.\n3. Candle 2: Small-bodied star that gaps up — body is above candle 1's body.\n4. Candle 3: Large bearish candle that gaps down from the star and penetrates at least 50% into candle 1's body.\n5. A Doji as the star (making it a 'Evening Doji Star') is even more reliable.",
    entryConfirmation:
      "• Short on the close of the third candle.\n• Ideal volume: candle 3 shows high volume — sellers are committed.\n• RSI overbought on candle 1 or 2 adds conviction.\n• Appearing at round numbers, all-time highs, or major resistance amplifies the signal.",
    stopLoss:
      "Stop above the high of the star (candle 2) or the high of the entire three-candle pattern. A breach above the star high shows bulls have recovered and the reversal has failed.",
    profitTarget:
      "Target the prior swing low or a measured move equal to the height of the pattern. In parabolic moves, Evening Stars at the peak can precede significant retracements — consider trailing stops rather than fixed targets.",
    exampleDescription:
      "BTC runs from $55K to $72K. Near $72K: Day 1 green close at $71,800. Day 2 Doji at $72,500 — exhaustion at ATH territory. Day 3 opens at $72,000, sells off hard, closes at $69,500. Short at Day 3 close, stop above $73,000, target $65,000.",
    relatedPatterns: ["shooting-star", "bearish-engulfing", "hanging-man", "three-black-crows"],
  },
  {
    id: "three-white-soldiers",
    name: "Three White Soldiers",
    type: "candlestick",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "Three consecutive large bullish candles, each opening within the prior body and closing near its high. A powerful signal of sustained buying pressure and trend initiation.",
    psychology:
      "Three consecutive sessions of controlled, sustained buying. Each candle opens slightly below the prior close (no gaps, steady accumulation) and marches higher, closing near its high. This pattern shows disciplined buying without panic or fomo — institutions and informed buyers are systematically accumulating. The consistency across three sessions signals conviction, not just a one-day spike.",
    detectionRules:
      "1. Three consecutive bullish (green) candles.\n2. Each candle opens within (or very near) the prior candle's body.\n3. Each candle closes near its high (upper wick should be minimal, less than 20% of body).\n4. Each close is progressively higher than the last.\n5. Candle sizes should be roughly similar — if candles are shrinking, the momentum is weakening.\n6. Appears after a downtrend or extended consolidation for reversal signal. Appears mid-trend for continuation.",
    entryConfirmation:
      "• For reversal: Enter on the close of the third soldier or on any minor pullback after the pattern completes.\n• For continuation: The pattern forms mid-trend after a brief pullback — enter on the third candle close.\n• Volume: Ideally increasing volume across the three candles — each day more buyers join.\n• Caution: After three strong green candles, some consolidation/pullback is normal. Don't chase the third candle at extended levels.",
    stopLoss:
      "Stop below the low of the first soldier (most conservative) or below the most recent swing low. For continuation patterns, stop below the pullback low.",
    profitTarget:
      "Extended targets are justified — this pattern often signals the beginning of a multi-week trend. Use a trailing stop rather than a fixed target. Key resistance levels become profit zones.",
    exampleDescription:
      "BTC consolidates for 3 weeks between $58K–$62K. Volume contracts. Then three strong daily candles: Day 1 closes at $64K, Day 2 at $67K, Day 3 at $70K. Each candle opens within the prior body, closes near its high, volume increases each day. This is Three White Soldiers emerging from consolidation — a high-conviction breakout entry.",
    relatedPatterns: ["bullish-engulfing", "morning-star", "hammer"],
  },
  {
    id: "three-black-crows",
    name: "Three Black Crows",
    type: "candlestick",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "Three consecutive large bearish candles after an uptrend, each closing near its low. Signals strong and sustained selling pressure — a serious reversal warning.",
    psychology:
      "The bearish counterpart of Three White Soldiers. Three sessions of controlled, systematic selling — no panic selling, but disciplined distribution. Price opens within the prior body and closes near the lows each day. This shows informed sellers are methodically distributing positions. The pattern is most significant when it appears after a significant rally and is accompanied by rising volume.",
    detectionRules:
      "1. Three consecutive bearish candles after an uptrend.\n2. Each candle opens within the prior candle's body.\n3. Each candle closes near its low (lower wick minimal).\n4. Each close is progressively lower.\n5. Bodies should be substantial — small-bodied crows are a weaker signal.\n6. Shrinking candle sizes on the third crow reduce reliability.",
    entryConfirmation:
      "• Short entry on the close of the third crow, or wait for a minor bounce and short into it.\n• Volume increasing across the three sessions strengthens the signal significantly.\n• Appearing after parabolic moves or at major resistance with RSI overbought = premium setup.\n• Don't short a minor correction that forms Three Black Crows in a strong bull market — context is critical.",
    stopLoss:
      "Stop above the high of the first crow or the pattern's high. A recovery above this level means buyers have absorbed selling.",
    profitTarget:
      "Target key support levels. This pattern in a bull market often signals a 10–20% correction rather than a full trend reversal — plan accordingly.",
    exampleDescription:
      "ETH reaches $4,200 after a 6-week rally. Three Black Crows form: Day 1 closes at $4,050, Day 2 at $3,850, Day 3 at $3,680. Each opens near the prior close, closes at the low. Volume rises each day. Short at $3,680, stop $4,100, target $3,300.",
    relatedPatterns: ["bearish-engulfing", "evening-star", "shooting-star"],
  },
  {
    id: "piercing-line",
    name: "Piercing Line",
    type: "candlestick",
    bias: "bullish",
    reliability: "medium",
    shortDescription:
      "A two-candle bullish reversal: a red candle followed by a green candle that opens below the red candle's low but closes above its midpoint. Shows buyers absorbing selling pressure.",
    psychology:
      "The first red candle continues the downtrend — bears still in control. The second candle opens with a gap down (additional bearish pressure), but then buyers surge and push price back above the midpoint of the first candle. The failed attempt to extend the decline followed by a strong recovery shows buyers are beginning to overwhelm sellers. This is a weaker signal than the Bullish Engulfing (it doesn't fully engulf) but still meaningful at key levels.",
    detectionRules:
      "1. Appears in a downtrend.\n2. First candle: bearish, continuing the downtrend.\n3. Second candle: opens below the first candle's low (gap down or at/below low).\n4. Second candle closes above the midpoint (50% level) of the first candle's body.\n5. The deeper the penetration above 50%, the stronger the signal. 70%+ penetration approaches Bullish Engulfing strength.\n6. Must not close above the first candle's open (if it does, it becomes Bullish Engulfing).",
    entryConfirmation:
      "• Entry on the close of the second candle or next candle's open.\n• Support confluence is important for this moderate-reliability pattern.\n• Volume: higher volume on the second candle than the first adds confidence.\n• RSI below 35 or at a key Fibonacci support increases reliability.",
    stopLoss:
      "Stop below the low of the second candle (the gap-down low).",
    profitTarget:
      "Target the resistance level above — minimum 1.5R. The Piercing Line often precedes a bounce rather than a full reversal, so taking partial profits quickly is prudent.",
    exampleDescription:
      "ADA in a downtrend. Red candle closes at $0.42. Next session gaps down to $0.40, but buyers immediately respond and close at $0.445 — above the midpoint of the prior candle ($0.44). Long at $0.445, stop $0.398, target $0.48.",
    relatedPatterns: ["bullish-engulfing", "hammer", "morning-star"],
  },
  {
    id: "dark-cloud-cover",
    name: "Dark Cloud Cover",
    type: "candlestick",
    bias: "bearish",
    reliability: "medium",
    shortDescription:
      "Bearish reversal at the top of an uptrend: a green candle followed by a red candle that opens above the green candle's high but closes below its midpoint. The bearish counterpart of the Piercing Line.",
    psychology:
      "The first green candle shows buyers still in control. The second candle gaps up (bulls initially excited), but sellers take over and drive price below the midpoint of the prior bullish session, erasing more than half the prior gains. The failed follow-through after the gap up shows buyers are losing momentum and sellers are arriving in force.",
    detectionRules:
      "1. Appears in an uptrend.\n2. First candle: bullish.\n3. Second candle: opens above the first candle's high (gap up), then closes below the midpoint of the first candle's body.\n4. Deeper closure into the first candle (closer to full engulfing) = stronger signal.\n5. Appears at resistance, round numbers, or overbought conditions for highest reliability.",
    entryConfirmation:
      "• Short on close of the second candle or next candle's open.\n• Volume on the second candle should be higher than the first.\n• RSI overbought (above 65–70) + pattern at resistance = strong setup.",
    stopLoss:
      "Stop above the high of the second candle (the gap-up high).",
    profitTarget:
      "Target prior support levels, minimum 1.5R. Often a precursor to further distribution rather than an immediate collapse.",
    exampleDescription:
      "BNB rallying. Green candle closes at $380. Next day gaps to $385 open, but sellers arrive — closes at $370, below the $375 midpoint of prior candle. Short at $370, stop $387, target $355.",
    relatedPatterns: ["bearish-engulfing", "shooting-star", "evening-star"],
  },
  {
    id: "spinning-top",
    name: "Spinning Top",
    type: "candlestick",
    bias: "neutral",
    reliability: "low",
    shortDescription:
      "A candle with a small body and roughly equal upper and lower wicks. Represents indecision — neither bulls nor bears dominate. Significance depends entirely on context and what follows.",
    psychology:
      "During the session, price traveled significantly in both directions but ended near where it started. Both buyers and sellers had opportunities but neither capitalized decisively. In isolation this means nothing. But in the context of a sustained trend — particularly after multiple strong trend candles — it signals that momentum is stalling. Sellers are testing buyers (or vice versa) and the balance of power is shifting.",
    detectionRules:
      "1. Small real body (less than 30% of total candle range).\n2. Upper and lower wicks both present and roughly equal in length.\n3. The key is context: a Spinning Top after 5 consecutive bullish candles is meaningful; a Spinning Top in a sideways range is noise.\n4. Multiple consecutive Spinning Tops in a row signal prolonged indecision — often precedes a sharp breakout in either direction.",
    entryConfirmation:
      "• Never trade a Spinning Top alone — always wait for the next candle's direction to trade.\n• Use as context: 'The trend is pausing here' — look for other setups (support/resistance, indicators, patterns).\n• Multiple Spinning Tops forming at a key level can be followed by a breakout trade in the breakout direction.",
    stopLoss:
      "Beyond the Spinning Top's extreme in the direction opposite to your trade.",
    profitTarget:
      "Depends on the setup used with the Spinning Top — the pattern itself doesn't define targets.",
    exampleDescription:
      "BTC has been rallying for 7 straight days. A Spinning Top forms at the $70K resistance level. RSI is at 72. This signals exhaustion — a potential reversal or consolidation. Wait for the next session: if it closes red below the Spinning Top low, potential short trigger. If it breaks above, trend may continue.",
    relatedPatterns: ["doji", "hanging-man", "shooting-star"],
  },
];

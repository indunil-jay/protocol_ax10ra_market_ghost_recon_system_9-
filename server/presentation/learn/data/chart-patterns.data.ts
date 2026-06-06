import type { PatternContent } from "@/domain/market/pattern.types";

export const CHART_PATTERNS: PatternContent[] = [
  {
    id: "head-and-shoulders",
    name: "Head and Shoulders",
    type: "chart",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "A three-peak reversal pattern at the top of an uptrend. The center peak (head) is higher than both shoulders. Confirmed by a break below the neckline. One of the most reliable reversal patterns.",
    psychology:
      "Left Shoulder: Normal pullback in an uptrend — buyers buy the dip. Head: Bulls make one final push to new highs, but volume is lower than the left shoulder rally (warning sign). Right Shoulder: Bulls attempt another push but fail to reach the head high — lower high shows momentum is gone. Neckline break: When price breaks the neckline support, it's a clear signal that the uptrend structure is broken. Longs who bought the head and right shoulder are now trapped, creating selling pressure as stops are hit.",
    detectionRules:
      "1. Left Shoulder: Price rallies to a high, pulls back to support (the neckline).\n2. Head: Price rallies to a higher high (the 'head'), pulls back again to the neckline.\n3. Right Shoulder: Price rallies again but fails to reach the head high, forms a lower high, then pulls back to the neckline.\n4. Neckline: The line connecting the two troughs after the left shoulder and head. Can be flat or slightly sloping.\n5. Volume: Should decrease on each peak (left shoulder → head → right shoulder) and spike on the neckline break.\n6. Right shoulder should be roughly symmetrical with the left shoulder in time and price.",
    entryConfirmation:
      "• Primary entry: Short on confirmed break below the neckline (candle close below neckline).\n• Conservative entry: Wait for price to break, then re-test (pull back up) the neckline from below, then short on the rejection — better risk-reward but not always guaranteed.\n• Volume: High volume on the neckline break is the key confirmation signal.\n• Do NOT enter on formation of the right shoulder — the pattern isn't confirmed yet.",
    stopLoss:
      "Stop above the right shoulder high. If price breaks above the right shoulder, the pattern has failed. Some traders use the head high as a wider stop for more tolerance.",
    profitTarget:
      "Measured move: measure the height from the head to the neckline. Project that distance downward from the neckline break point. This is the minimum target. Example: head at $100, neckline at $85 → height = $15 → target = $85 − $15 = $70.",
    exampleDescription:
      "BTC forms H&S over 8 weeks: Left shoulder at $68K, pullback to $62K (neckline). Head at $73K, pullback to $62K. Right shoulder at $70K, falls back to $62K. Neckline breaks at $62K on 2× average volume. Short entry at $62K close, stop at $71K (right shoulder), target $51K (measured move: $73K − $62K = $11K projected down).",
    relatedPatterns: ["double-top", "triple-top", "inverse-head-and-shoulders"],
  },
  {
    id: "inverse-head-and-shoulders",
    name: "Inverse Head and Shoulders",
    type: "chart",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "Mirror of H&S — three troughs at the bottom of a downtrend with the center trough lowest. Neckline break to the upside confirms a major bullish reversal.",
    psychology:
      "Left shoulder trough: Sellers dump, buyers absorb. Head trough: One final capitulation push to new lows — sellers are exhausted. Right shoulder trough: Sellers try again but can't reach the head low — higher low shows accumulation is happening. Neckline break: Shorts trapped below the head and right shoulder are squeezed as price breaks out, adding fuel to the rally. This is textbook institutional accumulation followed by markup.",
    detectionRules:
      "1. Three troughs: left shoulder, head (lowest), right shoulder (higher than head).\n2. Two neckline points: peaks between the troughs form the neckline resistance.\n3. Right shoulder should be roughly symmetrical with left shoulder.\n4. Volume: Often highest during the head (capitulation), decreases on right shoulder, then SURGES on neckline breakout.\n5. Neckline can be flat or slightly upward sloping (upward slope is slightly more bullish).",
    entryConfirmation:
      "• Primary: Long on neckline breakout (candle close above neckline) with volume surge.\n• Conservative: Wait for neckline retest from above, enter on bounce.\n• Confirmed by RSI breakout above 50 and MACD bullish crossover.",
    stopLoss:
      "Stop below the right shoulder low or below the neckline after a retest fails.",
    profitTarget:
      "Height from head to neckline projected upward from breakout. This is the minimum measured move target.",
    exampleDescription:
      "ETH bottoms: Left shoulder at $1,500, head at $1,200, right shoulder at $1,450. Neckline at $1,700. Breaks above $1,700 on 3× volume. Long at $1,700, stop at $1,380 (right shoulder), target $2,200 (neckline + $500 measured move).",
    relatedPatterns: ["double-bottom", "triple-bottom", "head-and-shoulders"],
  },
  {
    id: "double-top",
    name: "Double Top",
    type: "chart",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "Two peaks at approximately the same price level after an uptrend. Failure to make a new high is a sign of exhaustion. Confirmed by breaking below the valley between the peaks (the 'neckline').",
    psychology:
      "First peak: Price hits resistance, bulls take profits, price pulls back. Rally attempt: Bulls drive price back up, but the second rally fails at (or near) the same level as the first peak. This double rejection at the same resistance is significant — the market clearly refuses to accept higher prices. When price breaks the valley support, all longs entered during the consolidation between peaks are underwater, creating a cascade of stop-losses.",
    detectionRules:
      "1. Clear uptrend before the pattern.\n2. Two peaks at roughly the same price level (within 1–3% of each other).\n3. A valley between the peaks that serves as the neckline/support.\n4. The second peak should be slightly lower than the first (ideal but not required).\n5. Time between peaks: at least a few weeks on daily chart for pattern validity. Very close peaks are less reliable.\n6. Volume: should be lower on the second peak than the first.",
    entryConfirmation:
      "• Short on confirmed neckline break (close below the valley low).\n• Volume must increase on the breakdown.\n• Retest of neckline from below followed by rejection is a cleaner entry.\n• RSI showing bearish divergence (lower high on RSI while price makes equal high) is powerful confirmation.",
    stopLoss:
      "Stop above the second peak high. Any close above the second peak invalidates the pattern.",
    profitTarget:
      "Measured move: height from peaks to neckline, projected downward from neckline break. Example: peaks at $50K, neckline at $45K → height = $5K → target = $40K.",
    exampleDescription:
      "BTC peaks at $69,000 in November 2021, retraces to $58,000. Rallies back to $68,500 (second peak). Fails. Breaks $58K neckline with high volume. Short at $58K, stop at $69.5K, target $47K (measured move).",
    relatedPatterns: ["head-and-shoulders", "triple-top", "double-bottom"],
  },
  {
    id: "double-bottom",
    name: "Double Bottom",
    type: "chart",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "Two troughs at approximately the same level after a downtrend. The inability to make a new low signals demand absorption. Confirmed by a break above the peak between the troughs.",
    psychology:
      "First trough: Sellers push to new lows, buyers absorb the selling. Rally: Price bounces to the neckline resistance. Second trough: Sellers try again but can't break below the first trough — the support holds. This double defense of a price level signals strong buying interest. When price breaks the neckline resistance, sellers who shorted the rally are squeezed out, accelerating the breakout.",
    detectionRules:
      "1. Clear downtrend before the pattern.\n2. Two troughs at approximately the same price level (within 1–3%).\n3. A peak between them forms the neckline resistance.\n4. Second trough ideally slightly higher than the first (higher low = less selling pressure).\n5. RSI bullish divergence (RSI makes a higher low while price makes equal or lower low) at the second trough is a powerful confirming signal.",
    entryConfirmation:
      "• Long on confirmed neckline breakout with volume.\n• Conservative: Enter on neckline retest from above.\n• MACD bullish crossover at the second trough adds conviction.\n• Strong volume on the rally from the second trough — buyers are committed.",
    stopLoss:
      "Stop below the second trough low.",
    profitTarget:
      "Height from neckline to trough bottoms, projected upward from breakout point.",
    exampleDescription:
      "SOL drops from $180 to $95. First bottom at $95. Rallies to $120 (neckline). Second bottom at $97 — slightly higher, RSI shows divergence. Breaks $120 with strong volume. Long at $120, stop at $91, target $145.",
    relatedPatterns: ["inverse-head-and-shoulders", "triple-bottom", "double-top"],
  },
  {
    id: "triple-top",
    name: "Triple Top",
    type: "chart",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "Three failed attempts to break through the same resistance level. Even stronger than a Double Top — the resistance is proven three times. Break below the neckline is a major bearish signal.",
    psychology:
      "Three separate rallies, three separate failures at the same ceiling. After three attempts, market participants broadly accept that price cannot break through this level. When the neckline breaks, accumulated sell orders from three failed rallies are triggered simultaneously, creating powerful downside momentum. The longer the pattern took to form, the more significant the eventual breakdown.",
    detectionRules:
      "1. Three peaks at roughly the same resistance level.\n2. Price returns to approximately the same neckline support after each peak.\n3. Pattern can take several months to form on daily/weekly charts.\n4. Volume typically decreases with each successive peak — sellers require less effort to reject price.\n5. Distinguished from ascending triangle by having roughly equal peaks rather than rising from a flat base.",
    entryConfirmation:
      "• Short on high-volume close below the neckline.\n• Especially powerful when the third peak fails with an overbought indicator reading.\n• Long-term patterns (weeks to months) produce the most significant breakdowns.",
    stopLoss:
      "Above the third peak.",
    profitTarget:
      "Measured move: pattern height (peak to neckline) projected downward from neckline. Given the extended formation time, these patterns can precede significant trend reversals.",
    exampleDescription:
      "BTC tests $20K resistance three times over 6 months (in 2022). Neckline at $17,500. Third rejection fails. Breaks $17,500 → Short at $17,500, stop $20,500, target $14,500.",
    relatedPatterns: ["double-top", "head-and-shoulders", "triple-bottom"],
  },
  {
    id: "triple-bottom",
    name: "Triple Bottom",
    type: "chart",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "Three tests of the same support level that all hold. Three failed breakdowns confirm a major demand zone. Neckline breakout signals a powerful bullish reversal.",
    psychology:
      "Three times bears tried to push price below support — three times buyers stepped in decisively. This creates a proven, tested support zone. When the neckline breaks to the upside, bears who shorted at the support are stopped out, fueling the rally. The pattern represents patient accumulation by buyers who defended the level repeatedly.",
    detectionRules:
      "1. Three troughs at approximately the same support level.\n2. Neckline formed by the highs between troughs.\n3. Volume decreases on each successive trough — sellers are exhausted.\n4. Strong volume surge on neckline breakout is essential.\n5. RSI making higher lows across the three troughs is ideal.",
    entryConfirmation:
      "• Long on neckline breakout with strong volume.\n• RSI crossing above 50 on the breakout.\n• MACD bullish crossover adds confirmation.",
    stopLoss:
      "Below the third trough or below the proven support zone.",
    profitTarget:
      "Measured move from support to neckline, projected upward from neckline breakout.",
    exampleDescription:
      "ETH holds $1,500 three times over 3 months. Neckline at $1,800. Breaks above $1,800 on 3× average volume. Long at $1,800, stop $1,450, target $2,100.",
    relatedPatterns: ["double-bottom", "inverse-head-and-shoulders", "triple-top"],
  },
  {
    id: "ascending-triangle",
    name: "Ascending Triangle",
    type: "chart",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "A consolidation pattern with a flat resistance top and rising support lows. Buyers are accumulating aggressively. A breakout above the flat resistance is a strong bullish continuation or reversal signal.",
    psychology:
      "Each time price touches the flat resistance, some sellers exit (consistent supply). But the troughs after each rejection are higher — buyers are willing to pay increasingly more. This shows demand is growing relative to supply. When the flat resistance finally breaks, all the sellers at that level are exhausted and the breakout often accelerates sharply. Volume typically contracts during formation and explodes on breakout.",
    detectionRules:
      "1. Flat (horizontal) upper resistance line — price tests this level multiple times (at least 2–3 touches).\n2. Rising lower trendline — higher lows connecting at least 2–3 swing lows.\n3. Price range contracts as pattern matures.\n4. Pattern typically lasts 1–3 months on daily chart.\n5. Breakout usually occurs before price reaches the apex (typically 60–75% of the way to the apex).",
    entryConfirmation:
      "• Primary entry: Long on candle close above the flat resistance with volume expansion.\n• Conservative: Enter on retest of resistance-turned-support after the breakout.\n• Volume: Contraction during formation, explosion on breakout.\n• MACD bullish crossover during formation adds confluence.",
    stopLoss:
      "Below the last rising trendline touch or below the most recent higher low.",
    profitTarget:
      "Measured move: height of the triangle at its widest point (left side), added to the breakout point. Example: triangle base from $40K to $50K (height $10K), breakout at $50K → target $60K.",
    exampleDescription:
      "BTC consolidates for 6 weeks. Flat resistance at $67,000, tested 4 times. Higher lows: $60K, $62K, $64K, $65.5K. Pattern narrows. Breakout above $67K on 4× average volume. Long at $67K close, stop $64.5K, target $74K (base height ~$7K added).",
    relatedPatterns: ["bull-flag", "cup-and-handle", "symmetrical-triangle"],
  },
  {
    id: "descending-triangle",
    name: "Descending Triangle",
    type: "chart",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "Flat support bottom with declining resistance highs. Sellers are progressively more aggressive while buyers defend a fixed level. Support break is a strong bearish signal.",
    psychology:
      "Each bounce from the flat support gets weaker — lower highs show sellers are willing to sell at lower and lower prices. Meanwhile, buyers continue to defend the same support. This is an unequal battle — eventually the support breaks because the volume of selling exceeds the buying at that fixed level. When support breaks, trapped longs cascade their stops, creating a sharp decline.",
    detectionRules:
      "1. Flat (horizontal) lower support line, tested 2–3+ times.\n2. Declining upper resistance line — lower highs.\n3. Volume contracts during pattern, expands on breakdown.\n4. Breakdown usually occurs before reaching the apex.",
    entryConfirmation:
      "• Short on candle close below the flat support with volume expansion.\n• Retest of the broken support from below as resistance is a cleaner entry.\n• RSI below 50 during formation adds bearish context.",
    stopLoss:
      "Above the most recent lower high or above the flat support line (now resistance) after breakdown.",
    profitTarget:
      "Pattern height (widest point) subtracted from the breakdown level.",
    exampleDescription:
      "SOL has flat support at $130. Lower highs: $155, $148, $142, $136. Pattern narrows. Breaks $130 on high volume. Short at $130, stop $137, target $105.",
    relatedPatterns: ["bear-flag", "symmetrical-triangle", "head-and-shoulders"],
  },
  {
    id: "symmetrical-triangle",
    name: "Symmetrical Triangle",
    type: "chart",
    bias: "neutral",
    reliability: "medium",
    shortDescription:
      "Converging trendlines with lower highs and higher lows — equal compression from both sides. Direction of breakout determines bias. Requires confirmation before trading.",
    psychology:
      "Both buyers and sellers are becoming increasingly indecisive — neither side can push price significantly in either direction. The range contracts as participants wait for new information or a catalyst. This 'coiling' action typically precedes a sharp move. The direction of the eventual breakout is driven by the dominant force entering when the pattern resolves.",
    detectionRules:
      "1. Descending upper trendline (lower highs).\n2. Ascending lower trendline (higher lows).\n3. At least 4 touch points (2 on each side).\n4. Volume contracts during formation.\n5. Price typically breaks out 60–75% of the way to the apex.\n6. No directional bias until breakout — trade the direction of the breakout.",
    entryConfirmation:
      "• Wait for a confirmed candle close outside of one of the trendlines.\n• Volume surge on breakout is essential — low-volume breakouts are frequently false.\n• Wait for the breakout candle to close, not just touch, the trendline boundary.",
    stopLoss:
      "For bullish breakout: stop below the lower trendline at the breakout point. For bearish: stop above the upper trendline.",
    profitTarget:
      "Height of triangle (widest point) added to or subtracted from breakout point.",
    exampleDescription:
      "ETH consolidates for 4 weeks. Lower highs: $3,400 → $3,300 → $3,200. Higher lows: $3,000 → $3,050 → $3,100. Pattern coils. Breaks above $3,200 upper line on 3× volume. Long at $3,200, stop $3,050, target $3,600.",
    relatedPatterns: ["ascending-triangle", "descending-triangle", "bull-flag"],
  },
  {
    id: "bull-flag",
    name: "Bull Flag",
    type: "chart",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "A sharp bullish 'flagpole' followed by a tight, slightly downward-sloping consolidation channel (the 'flag'). One of the most reliable continuation patterns in trending markets.",
    psychology:
      "The flagpole represents explosive buying — often news-driven or a breakout from a major level. The flag is a brief, orderly pullback as early buyers take partial profits and weak hands exit. Volume contracts sharply during the flag, showing selling pressure is light — sellers aren't interested in shorting the pullback, they're just early longs locking in gains. When volume expands again on the breakout from the flag, new buyers enter at 'corrected' prices and the trend resumes.",
    detectionRules:
      "1. Flagpole: Sharp, near-vertical price move of at least 10–15% (higher is better) on strong volume.\n2. Flag: Price consolidates in a narrow, parallel channel that slopes slightly downward (counter to the uptrend). Ideally 3–5 weeks maximum.\n3. Volume: High on the pole, contracts significantly during flag, expands on breakout.\n4. The flag should retrace 30–50% of the pole at most — deep retraces weaken the pattern.\n5. Tight, orderly price action during the flag (not wide swings) is ideal.",
    entryConfirmation:
      "• Entry on breakout above the upper flag channel line — wait for candle close.\n• Volume surge on breakout is essential.\n• The tighter and more orderly the flag, the more reliable the breakout.\n• RSI recovering from a minor pullback (not deep oversold) during the flag is constructive.",
    stopLoss:
      "Below the lower channel of the flag, or below the midpoint of the pole for a tighter stop.",
    profitTarget:
      "Measured move: add the full flagpole height to the breakout point. This gives the minimum target. In strong uptrends, bull flags can resolve into further pole-flag patterns.",
    exampleDescription:
      "BTC spikes from $58K to $67K in 4 days (flagpole, +15.5%). Then consolidates for 10 days in a tight channel between $65K–$67K, drifting slightly lower. Volume drops 70% vs. the flagpole. Breaks above $67K on volume surge. Long at $67K, stop at $64.5K, target $76K ($67K + $9K pole height).",
    relatedPatterns: ["ascending-triangle", "cup-and-handle", "bear-flag"],
  },
  {
    id: "bear-flag",
    name: "Bear Flag",
    type: "chart",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "Sharp bearish 'flagpole' followed by a brief, slightly upward-sloping consolidation channel. The mirror of the Bull Flag — a high-reliability bearish continuation pattern.",
    psychology:
      "The flagpole is a sharp sell-off on high volume — panic, news, or major support breach. The flag is a weak, low-volume bounce as short sellers take partial profits and some buyers try to 'catch the knife.' But volume is light — buyers aren't committed. When the flag breaks down, the remaining longs are stopped out and new shorts enter, resuming the downtrend.",
    detectionRules:
      "1. Flagpole: Sharp, significant decline on high volume.\n2. Flag: Slight upward channel consolidation, counter to the downtrend, lasting days to a few weeks.\n3. Volume contracts sharply during the flag.\n4. Flag retraces 30–50% of the pole at most (shallow bounce).\n5. Each day of the flag on lower and lower volume signals lack of buying conviction.",
    entryConfirmation:
      "• Short on breakdown below the lower flag channel line — candle close confirmation.\n• Volume increase on breakdown is essential.\n• RSI below 50 during flag formation adds conviction.",
    stopLoss:
      "Above the upper channel of the flag.",
    profitTarget:
      "Measure the flagpole height and subtract from the flag breakdown point.",
    exampleDescription:
      "ETH drops from $3,200 to $2,700 (flagpole). Then bounces weakly to $2,850 over 8 days in a tight upward channel on declining volume. Breaks below $2,750 on high volume. Short at $2,750, stop $2,870, target $2,250.",
    relatedPatterns: ["bull-flag", "descending-triangle", "head-and-shoulders"],
  },
  {
    id: "cup-and-handle",
    name: "Cup and Handle",
    type: "chart",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "A rounded bottom (the cup) followed by a brief downward drift (the handle). Popularized by William O'Neil. A long-duration accumulation pattern that often precedes major breakouts.",
    psychology:
      "The cup is a rounded, U-shaped recovery from a significant decline — gradual institutional accumulation over weeks or months. The left side is distribution (smart money selling), the bottom is accumulation (smart money buying), the right side is markup. The handle is a final shakeout — weak hands are flushed out with a brief pullback before the breakout. The more rounded (vs. V-shaped) the cup, the healthier the base.",
    detectionRules:
      "1. Prior uptrend before the pattern begins.\n2. Cup: Rounded U-shape, ideally symmetric. Decline of 15–35% from the left rim to the bottom. Duration: several weeks to many months on daily chart.\n3. Right rim should reach approximately the same price as the left rim.\n4. Handle: Slight downward drift from the right rim, lasting 1–4 weeks, staying in the upper half of the cup.\n5. Handle volume contracts during formation.\n6. Breakout: Close above the handle's upper resistance line (which is near the cup rim) on high volume.",
    entryConfirmation:
      "• Long on breakout above handle resistance with high-volume candle close.\n• Volume on the breakout ideally 1.5–2× the 50-day average.\n• The breakout level is the cup rim (prior high) — the stock is making a new high.\n• On-balance volume (OBV) rising during cup formation shows quiet accumulation.",
    stopLoss:
      "Below the bottom of the handle (the most recent low during handle formation). Can also use below the cup midpoint for a wider stop.",
    profitTarget:
      "Classic: add the depth of the cup to the breakout point. Conservative: 1–1.5× the cup depth. This is a long-duration base — expect proportionally significant breakouts.",
    exampleDescription:
      "BTC rallied to $30K, dropped to $15K over 3 months (cup bottom), recovered to $29K (right rim approaching left rim) — rounded U shape. Handle forms: pulls back to $27K over 2 weeks on declining volume. Breaks above $29,500 on 2× volume. Long at $29,500, stop $26,500, target $44,500 (cup depth $15K added).",
    relatedPatterns: ["bull-flag", "ascending-triangle", "inverse-head-and-shoulders"],
  },
  {
    id: "wedge-rising",
    name: "Rising Wedge",
    type: "chart",
    bias: "bearish",
    reliability: "high",
    shortDescription:
      "Two converging, upward-sloping trendlines with both support and resistance rising. Despite the upward direction, this is a bearish pattern — momentum is weakening as price compresses toward a breakdown.",
    psychology:
      "Price is rising, but the rallies are getting smaller and weaker — buyers have less and less firepower with each push. Meanwhile, selling pressure is building just above. Volume typically declines throughout the formation. When the lower support trendline breaks, the buyers who held through the rising wedge are trapped, creating a cascade of selling. The breakdown is often sharp.",
    detectionRules:
      "1. Two upward-sloping trendlines that converge (upper resistance line rises more steeply than lower support, causing them to converge).\n   OR: Both lines rise but with different slopes that will eventually meet.\n2. At least 2 touches on each trendline.\n3. Volume declining throughout — despite rising prices, conviction is absent.\n4. Appears after an uptrend (reversal) or mid-downtrend (continuation after a weak rally).\n5. Near the end of the wedge, candlesticks should be smaller and more choppy.",
    entryConfirmation:
      "• Short on a close below the lower trendline with volume expansion.\n• Wait for retest of the broken support (now resistance) if possible for a better entry.\n• RSI bearish divergence (lower high on RSI while price makes higher high) during formation is a key signal.",
    stopLoss:
      "Above the most recent high inside the wedge or above the upper trendline.",
    profitTarget:
      "Measured move: the height of the wedge at its widest point projected downward from the breakdown. Also target the origin of the wedge (where the pattern started).",
    exampleDescription:
      "After a 30% rally, BTC forms a Rising Wedge over 3 weeks. Both trendlines slope up but converge. Volume drops 60% vs the initial rally. RSI shows bearish divergence. Support trendline breaks. Short on break, stop above upper trendline, target the base of the wedge.",
    relatedPatterns: ["wedge-falling", "descending-triangle", "bear-flag"],
  },
  {
    id: "wedge-falling",
    name: "Falling Wedge",
    type: "chart",
    bias: "bullish",
    reliability: "high",
    shortDescription:
      "Two converging, downward-sloping trendlines. Despite the downward direction, this is a bullish reversal pattern — selling momentum is exhausting as the wedge compresses toward a breakout.",
    psychology:
      "Price is declining but the declines are getting smaller — sellers are running out of ammunition. Each lower low is less dramatic than the last. Meanwhile, buyers are gradually gaining confidence, lifting the lows. When price breaks above the upper resistance trendline, shorts are squeezed and new longs pile in. The breakout from a Falling Wedge often occurs with a gap up or strong momentum candle.",
    detectionRules:
      "1. Two downward-sloping trendlines that converge.\n2. Both upper and lower trendlines slope downward, but upper slopes more steeply (or lower has a more gentle slope) — causing convergence.\n3. Volume declines during formation — sellers are losing conviction.\n4. At least 2 touches on each trendline.\n5. Can appear as a reversal pattern after a downtrend or as a continuation pattern during a brief pullback in an uptrend.",
    entryConfirmation:
      "• Long on close above the upper resistance trendline with volume expansion.\n• Retest of the broken resistance as support is an ideal entry.\n• RSI bullish divergence (higher lows on RSI while price makes lower lows) during formation strongly supports the pattern.\n• MACD bullish crossover near the breakout adds confirmation.",
    stopLoss:
      "Below the most recent low inside the wedge, or below the lower trendline at breakout.",
    profitTarget:
      "Height of the wedge at its widest point projected upward. Also target previous resistance levels above.",
    exampleDescription:
      "ETH falls from $3,500, forming a Falling Wedge. Volume shrinks daily. RSI makes higher lows while price makes lower lows (divergence). Wedge narrows. Breaks above upper trendline. Long at breakout, stop below recent low, target the origin of the wedge.",
    relatedPatterns: ["wedge-rising", "ascending-triangle", "bull-flag", "cup-and-handle"],
  },
];

export interface ChecklistStep {
  id: string;
  label: string;
  description: string;
  passCondition: string;
  failAction: string;
}

export interface ChecklistPhase {
  id: string;
  phase: number;
  title: string;
  icon: string;
  color: string;
  description: string;
  steps: ChecklistStep[];
}

export const ENTRY_CHECKLIST: ChecklistPhase[] = [
  {
    id: "higher-timeframe",
    phase: 1,
    title: "Higher Timeframe Context",
    icon: "🗺",
    color: "blue",
    description:
      "Before any entry, zoom out. The higher timeframe (HTF) is the map — it tells you whether you're trading with the tide or against it. 80% of your edge comes from being on the right side of the HTF.",
    steps: [
      {
        id: "htf-trend",
        label: "What is the Daily/4H trend?",
        description:
          "Determine the dominant trend on the timeframe 3–5× higher than your entry timeframe. Is price making higher highs and higher lows (uptrend)? Lower highs and lower lows (downtrend)? Or choppy (range)?",
        passCondition:
          "HTF trend is clear and aligns with your trade direction. Bullish: higher highs / higher lows. Bearish: lower highs / lower lows.",
        failAction:
          "If HTF is choppy or trending against you, reduce position size by 50% or skip the trade entirely. Counter-trend trades need 2× the confirmation.",
      },
      {
        id: "htf-structure",
        label: "Are you trading from a key HTF level?",
        description:
          "The best entries are at levels that matter on the higher timeframe — previous swing highs/lows, weekly opens, monthly levels, or high-volume price areas. Minor support/resistance on a 5M chart is noise.",
        passCondition:
          "Your entry zone lines up with a clear HTF structure level: daily support/resistance, weekly pivot, or prior consolidation zone.",
        failAction:
          "If the setup is at a random intraday level with no HTF significance, skip it. Wait for price to reach an HTF level before building a thesis.",
      },
      {
        id: "htf-supply-demand",
        label: "Is there clear space to target?",
        description:
          "Look 2–3R above your entry (for longs). Is there a major resistance, gap fill, or distribution zone that would block the move? If a strong resistance sits at 1.5R, the trade lacks room to breathe.",
        passCondition:
          "No significant HTF resistance within 2R of your entry. Price has room to move to T1 without hitting a major obstacle.",
        failAction:
          "Reduce the trade size or skip. A setup with resistance at 1R is a 1:1 trade at best — not worth the risk.",
      },
    ],
  },
  {
    id: "market-structure",
    phase: 2,
    title: "Market Structure Confirmation",
    icon: "🏗",
    color: "purple",
    description:
      "Your entry timeframe needs to confirm the HTF bias with its own structure. You're looking for the entry timeframe to 'agree' — showing signs that the move is beginning, not already over.",
    steps: [
      {
        id: "structure-break",
        label: "Has structure shifted in your direction?",
        description:
          "For longs: the entry timeframe should have broken a recent lower high structure (first sign that sellers are losing control). For shorts: price should have broken below a recent higher low.",
        passCondition:
          "A clear market structure break (MSB) or change of character (CHOCH) visible on the entry timeframe in the trade direction.",
        failAction:
          "Do not enter before structure shifts. A bullish HTF bias combined with a still-bearish entry timeframe = early, high-risk entry. Wait for the ETF to turn.",
      },
      {
        id: "swing-point",
        label: "Is the last swing point respected?",
        description:
          "Price should be holding above the most recent swing low (for longs). If price is continuously making lower lows on the entry timeframe, the structure is still bearish regardless of HTF.",
        passCondition:
          "The last swing low (for longs) remains intact. Price is not below the prior low that would invalidate the bullish thesis.",
        failAction:
          "If price breaks below the prior swing low, the structural bias has flipped. Exit existing longs, do not add new longs.",
      },
      {
        id: "consolidation",
        label: "Is there a consolidation zone to trade from?",
        description:
          "The best setups emerge from clear consolidation (accumulation/distribution) zones rather than straight-line moves. Consolidation = energy compression = explosive directional move.",
        passCondition:
          "Price has consolidated for 3+ candles, forming a clear range. The range compression is visible — candles are smaller than the prior trend candles.",
        failAction:
          "Entries after vertical, parabolic moves lack consolidation. These are very-high-risk. Wait for a pullback and consolidation before the next entry.",
      },
    ],
  },
  {
    id: "entry-timing",
    phase: 3,
    title: "Entry Timing & Trigger",
    icon: "⏱",
    color: "green",
    description:
      "Even with perfect HTF and structure alignment, a bad entry can turn a winning trade into a loser. Your trigger is the final confirmation — the specific candle or price action signal that says 'now'.",
    steps: [
      {
        id: "trigger-candle",
        label: "Is there a clear trigger candle?",
        description:
          "The trigger candle is the price action signal that initiates the entry: bullish engulfing, pin bar with a long wick, inside bar breakout, or a strong momentum candle closing beyond the key level.",
        passCondition:
          "A named, clear candle pattern at the setup level. The candle's body closes in the trade direction. Indecision doji candles at the trigger level are NOT entries — wait for the follow-through.",
        failAction:
          "No trigger candle = no entry. Guessing at an entry without a specific signal is gambling. The candle close is your confirmation.",
      },
      {
        id: "session-timing",
        label: "Are you in the right session?",
        description:
          "Entries during the Asian session (low volume) often fail to follow through. The highest-quality moves occur during the London open (7–10 AM UTC) and NY session open (2:30–5:00 PM UTC).",
        passCondition:
          "Entry is during an active session: London open, NY session, or the overlap (12–3 PM UTC). High-volume periods create sustained directional moves.",
        failAction:
          "Asian session setups: reduce size by 50% or avoid. Late NY session (after 8 PM UTC) setups are often choppy. These can be valid but require tighter risk management.",
      },
      {
        id: "volume-confirm",
        label: "Is volume confirming the move?",
        description:
          "Volume should expand on your entry candle compared to the average of the prior 5 candles. Expanding volume = institutional participation. Shrinking volume on a breakout = likely fakeout.",
        passCondition:
          "Trigger candle volume is ≥1.2× the 5-candle average. Volume is visibly larger on the chart.",
        failAction:
          "Low-volume trigger = reduce size or wait for a higher-volume confirmation candle. Never fight low volume — the move likely won't sustain.",
      },
    ],
  },
  {
    id: "risk-management",
    phase: 4,
    title: "Risk Management Before Entry",
    icon: "🛡",
    color: "red",
    description:
      "Every trade must have a clearly defined max loss before you click the button. If you can't define the stop, you can't define the risk. If you can't define the risk, you should not trade.",
    steps: [
      {
        id: "stop-defined",
        label: "Is your stop loss level defined?",
        description:
          "Your stop loss must be at a structural level — not an arbitrary price or a round number. The stop invalidates your trade thesis if hit. For longs: below the structural support. For shorts: above structural resistance.",
        passCondition:
          "Stop level is clearly identified and is at a structural price (below a swing low, below a support zone, etc.). The stop is not just -X% from entry.",
        failAction:
          "If you cannot identify a structural stop level, the setup does not have a clear invalidation point. Do not enter.",
      },
      {
        id: "rr-ratio",
        label: "Is the risk-reward ratio ≥ 1:2?",
        description:
          "Calculate: (Target Price − Entry Price) / (Entry Price − Stop Price). Anything below 1:2 is not worth taking. The math of trading only works in your favor with consistent 1:2+ setups.",
        passCondition:
          "R:R ≥ 1:2. Ideally ≥ 1:3. The first target (T1) is at minimum 2× your stop distance away from entry.",
        failAction:
          "R:R below 1:2: skip the trade or move the entry closer to the structure level. Never widen the stop to make the R:R work — that's backwards risk management.",
      },
      {
        id: "position-size",
        label: "Is position size within your risk limit?",
        description:
          "Maximum risk per trade = 1–2% of total capital. Position size = (Account × Risk%) / (Entry − Stop). This must be calculated before entry — not after.",
        passCondition:
          "Position size calculated. Dollar risk ≤ 2% of account. Position does not exceed 20% of total account value (to avoid overleverage).",
        failAction:
          "Reduce position size until risk ≤ 2% of account. NEVER increase position size to 'compensate' for a wider stop — that's how accounts blow.",
      },
      {
        id: "invalidation",
        label: "Can you accept the full loss if stopped out?",
        description:
          "This is the final mental check. Before entering, visualize the stop being hit. You lose the planned amount. Can you accept that outcome without emotional impact? If not, reduce size.",
        passCondition:
          "You can accept the loss. The dollar risk feels appropriate for one trade. You will not revenge-trade if stopped.",
        failAction:
          "If the potential loss is causing anxiety before entry, the position is too large. The only fix is reducing size. Emotional sizing leads to irrational decisions.",
      },
    ],
  },
  {
    id: "final-check",
    phase: 5,
    title: "Final Pre-Entry Checks",
    icon: "✅",
    color: "yellow",
    description:
      "The last 30 seconds before pulling the trigger. Quick environmental checks to make sure you're not walking into a trap.",
    steps: [
      {
        id: "news-check",
        label: "No major news in the next 30 minutes?",
        description:
          "Check an economic calendar for scheduled events: FOMC, CPI, Fed speakers, major earnings, or crypto-specific events. News can cause instantaneous moves that ignore your technical levels.",
        passCondition:
          "No high-impact events scheduled within 30 minutes of your entry. 'Medium' impact events are acceptable with a wider stop.",
        failAction:
          "High-impact news expected soon: wait until after the event. News trades should be taken after the spike settles, not before into the uncertainty.",
      },
      {
        id: "correlated-assets",
        label: "Are correlated assets aligned?",
        description:
          "BTC/ETH/altcoins are highly correlated. If you're longing ETH but BTC is rolling over, your trade faces a headwind. Check the lead asset (usually BTC) for alignment.",
        passCondition:
          "Lead asset (BTC for crypto altcoins) is trending or neutral in your direction. No major divergence.",
        failAction:
          "If BTC is in a clear bearish move while you're trying to long an altcoin, reduce size significantly or wait for BTC to stabilize.",
      },
      {
        id: "trade-journal",
        label: "Is the trade recorded in your journal?",
        description:
          "Before entry, log: asset, direction, entry price, stop, target, R:R, and your reasoning in 1 sentence. This pre-trade journaling keeps you accountable and builds a data library for improvement.",
        passCondition:
          "Entry logged before execution. Even a quick note: 'BTC long at 45,000, stop 44,500, T1 46,000, 1:2 RR, EMA pullback setup.'",
        failAction:
          "If you skip journaling, you have no feedback loop. Skipping journals is the single biggest mistake consistent traders make. No journal = no improvement.",
      },
    ],
  },
];

export interface TradingFramework {
  id: string;
  title: string;
  description: string;
  steps: string[];
  timeRequired: string;
}

export const DECISION_FRAMEWORKS: TradingFramework[] = [
  {
    id: "top-down-analysis",
    title: "Top-Down Multi-Timeframe Analysis",
    description:
      "Start from the Weekly chart and work down to your entry timeframe. Each timeframe must agree before executing.",
    steps: [
      "Weekly: Is the macro trend bullish, bearish, or ranging? Mark the major weekly levels.",
      "Daily: Confirm the daily trend aligns. Mark daily support/resistance zones.",
      "4H: Identify the recent swing structure and key levels for the trade.",
      "1H: Find the setup pattern and the specific entry zone.",
      "15M/5M: Time the precise entry with the trigger candle.",
    ],
    timeRequired: "10–15 minutes per asset before session start",
  },
  {
    id: "3-confirmations",
    title: "3 Confirmations Rule",
    description:
      "Never enter a trade with fewer than 3 independent confirmations. Confluence is what separates professional setups from gamblers.",
    steps: [
      "Confirmation 1 — Structural: Price is at a key HTF structure level (support/resistance/trend line).",
      "Confirmation 2 — Pattern: A recognizable chart or candlestick pattern is forming at that level.",
      "Confirmation 3 — Indicator: An indicator confirms the signal (RSI divergence, MACD crossover, volume spike).",
      "Bonus Confirmation: Session timing aligns (NY open, London open).",
      "If you have only 1 or 2 confirmations, reduce position size by 50%.",
    ],
    timeRequired: "5 minutes per trade setup evaluation",
  },
  {
    id: "sbr-rbs",
    title: "Support-Becomes-Resistance (SBR) / Resistance-Becomes-Support (RBS)",
    description:
      "The most reliable price levels are former S/R zones that flip their role. These are high-probability entries because they represent confirmed market memory.",
    steps: [
      "Mark all significant swing highs and lows on the Daily/4H chart.",
      "Identify price levels that have been tested 3+ times (strong memory level).",
      "When price breaks above a resistance, wait for a pullback to that level — it should now act as support (RBS).",
      "When price breaks below support, wait for a rally back to that level — it should now act as resistance (SBR).",
      "Enter with the flip confirmed (1–2 closes from the flipped level). Stop beyond the level.",
    ],
    timeRequired: "Mark weekly during weekend analysis; update daily",
  },
];

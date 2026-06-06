export interface RiskRule {
  id: string;
  rule: string;
  why: string;
  howTo: string;
  example: string;
  category: "sizing" | "stops" | "portfolio" | "process";
}


export interface PsychologyTrap {
  id: string;
  name: string;
  icon: string;
  description: string;
  symptoms: string[];
  solution: string;
  mantra: string;
}

export interface TradingHack {
  id: string;
  title: string;
  category: "execution" | "mindset" | "analysis" | "workflow";
  difficulty: "beginner" | "intermediate" | "advanced";
  insight: string;
  howToApply: string;
  whyItWorks: string;
}

export const RISK_RULES: RiskRule[] = [
  {
    id: "one-percent-rule",
    rule: "Never risk more than 1–2% of total capital on a single trade",
    why: "At 1% risk per trade, you can lose 20 consecutive trades and still have 82% of your capital. At 10% risk, 10 consecutive losses wipes you out. Drawdowns of 10–15 losing trades in a row are normal in any strategy.",
    howTo:
      "Position size formula: (Account Balance × Risk %) / (Entry Price − Stop Price) = Number of units/contracts. Example: $10,000 account, 1% risk = $100 max loss. Stop distance = $200. Position size = $100 / $200 = 0.5 units.",
    example:
      "Account: $20,000. Risk per trade: 1% = $200. BTC entry at $45,000, stop at $44,000 (distance = $1,000). Position: $200 / $1,000 = 0.2 BTC ($9,000 notional, leveraged or spot).",
    category: "sizing",
  },
  {
    id: "daily-loss-limit",
    rule: "Set a hard daily loss limit of 3% and stop trading if hit",
    why: "Bad trading days cluster together. If you're down 3% by noon, the market is telling you that your read is wrong today — not that you should keep fighting. Forcing trades in that mental state compounds losses.",
    howTo:
      "Before each session, write down your daily stop: 3% of account. When hit, close all open trades and step away for the day. No exceptions. This rule alone can save traders from account-blowing revenge spirals.",
    example:
      "Account: $10,000. Daily limit: $300 (3%). After 3 losing trades totaling $300, the screen goes off. The best traders in the world have strict daily cut rules — it is not weakness, it is discipline.",
    category: "process",
  },
  {
    id: "scale-out",
    rule: "Scale out of winners — never exit 100% at once",
    why: "Scaling out locks in partial profits (removing emotional pressure) while letting the remaining position run for full potential. Taking 50% off at T1 means a stop-out on the remaining position is a break-even trade overall.",
    howTo:
      "Divide exits into 2–3 tranches: T1 (50% at 1:1 or first resistance), T2 (25% at 1:2 or second resistance), T3 (25% trail stop). After T1, move stop to break-even on the remaining position.",
    example:
      "Long BTC at $44,000, stop $43,500. T1: $45,000 (1:2 R:R) — close 50%. Move stop to $44,000 (break-even). T2: $46,000 — close 25%. T3: trail remaining 25% below each new higher low until stopped.",
    category: "sizing",
  },
  {
    id: "correlation-risk",
    rule: "Don't stack correlated positions — treat them as one trade",
    why: "In crypto, BTC drops 10% and everything drops with it. If you're long BTC, ETH, SOL, and AVAX simultaneously, you're not holding 4 trades — you're holding 4 units of the same trade. One macro event wipes all 4.",
    howTo:
      "Count correlated assets as one position: max 2% risk across all correlated trades. If you're long 3 crypto longs: total risk = 2% of account (not 2% × 3 = 6%). Diversify by finding uncorrelated setups (e.g., BTC long + DXY short).",
    example:
      "Wrong: Long BTC 1%, Long ETH 1%, Long SOL 1% = effectively 3% risk on one macro move. Correct: Long BTC 0.7% + Long ETH 0.7% + Long SOL 0.6% = 2% total crypto exposure.",
    category: "portfolio",
  },
  {
    id: "break-even-rule",
    rule: "Move stop to break-even once the trade is up 1R",
    why: "A trade that reaches 1:1 R:R has proven the direction correct. Moving the stop to break-even converts it from a losing risk into a 'free' trade. The worst outcome becomes 0 (not a loss). This builds confidence and reduces psychological pressure.",
    howTo:
      "When price reaches Entry + (Entry − Stop), move stop to Entry price. Now the trade cannot lose money. Only do this if price has also broken a structural level (not just a round number) — premature stop moves get stopped out in noise.",
    example:
      "Entry: $45,000. Stop: $44,500 (−$500). Price reaches $45,500 (+$500 = 1:1). Move stop to $45,000 (break-even). Trade is now risk-free. Continue targeting T2 at $46,000.",
    category: "stops",
  },
  {
    id: "no-widen-stops",
    rule: "NEVER widen your stop loss after entry",
    why: "Widening a stop after entry is the most common way amateur traders turn small losses into account-crushing losses. The original stop was placed because that level invalidates the setup. If you widen it, you're ignoring your own analysis.",
    howTo:
      "Your stop is set before entry. After entry, the stop can only move in the trade's favor (to break-even or trailing). It NEVER moves further from entry. If the trade hits the stop, it exits — that's the point of a stop.",
    example:
      "You're long at $45,000 with a stop at $44,000. Price drops to $44,100. You feel the urge to move the stop to $43,500 to 'give it room.' DON'T. The $44,000 level was your invalidation — let the stop hit.",
    category: "stops",
  },
];

export const PSYCHOLOGY_TRAPS: PsychologyTrap[] = [
  {
    id: "fomo",
    name: "FOMO — Fear of Missing Out",
    icon: "🚀",
    description:
      "Seeing a coin pump 30% and buying at the top because you fear missing 'more upside.' FOMO trades are almost always the worst entries — you're buying after institutions have already distributed.",
    symptoms: [
      "Chasing a price that's already moved 10%+ from the setup",
      "Entering with no clear stop because you 'just need to be in'",
      "Buying round tops that look like vertical lines on the chart",
      "Increasing position size because the trade 'feels certain'",
    ],
    solution:
      "Create a rule: If the entry price has moved more than 2% from the original setup level, the trade is over. Either wait for a pullback/retest or skip entirely. FOMO trades statistically underperform by 40% vs. patient setups.",
    mantra: "If I missed it, the next setup is always coming. Missing a trade costs nothing. Chasing a trade costs real money.",
  },
  {
    id: "revenge-trading",
    name: "Revenge Trading",
    icon: "🔥",
    description:
      "Taking impulsive, oversized trades immediately after a loss to 'win back' what you lost. The market doesn't know you had a loss — and it doesn't care. Revenge trades are made with emotion, not analysis.",
    symptoms: [
      "Doubling position size after a loss",
      "Entering a new trade within 5 minutes of being stopped out",
      "Taking the opposite direction of your previous trade 'because it went that way'",
      "Feeling anger or frustration at the market after a loss",
    ],
    solution:
      "Implement a mandatory 15-minute break after any stop-out. Write down what happened and why in your journal. Only re-enter if a fresh, valid setup appears — not to recover the loss. If you feel emotional, trade 50% of normal size.",
    mantra: "A loss is the cost of doing business. The market owes me nothing. My edge plays out over 100 trades, not 1.",
  },
  {
    id: "overtrading",
    name: "Overtrading",
    icon: "📊",
    description:
      "Taking too many trades — often out of boredom or a need to 'always be in the market.' More trades does not mean more profit. Most professional traders take only 1–3 high-quality setups per day.",
    symptoms: [
      "Opening and closing positions within minutes multiple times",
      "Trading during the Asian session when setups are low quality",
      "Entering trades that score 2/5 on your checklist instead of waiting for 5/5",
      "Feeling anxious or bored when not in a trade",
    ],
    solution:
      "Set a maximum of 3 trades per day. Before taking any trade, it must score at least 3 out of 5 on your personal checklist. Track your 'trades per day' metric — high trade count almost always correlates with worse performance.",
    mantra: "Patience is a position. Cash is a trade. Waiting for the A+ setup IS the strategy.",
  },
  {
    id: "premature-exit",
    name: "Premature Exit (Scared Money)",
    icon: "😰",
    description:
      "Exiting a winning trade too early out of fear it will reverse. Missing the full move by taking tiny profits while being stopped out on losses at full size — a guaranteed way to a negative expectancy.",
    symptoms: [
      "Taking 0.5R profit when target was 2R",
      "Closing trades at the first sign of any retracement",
      "Feeling relief when exiting, not satisfaction at target",
      "Watching trades go to 3R after you exited at 0.5R",
    ],
    solution:
      "The solution is mechanical exits: set your stop and target orders immediately after entry. Do NOT watch the trade tick by tick. Let the market decide. Your emotional feeling about a trade is noise — the original analysis was based on logic.",
    mantra: "Set it and step away. My analysis was right when the price was right. A drawdown inside a winning trade is normal.",
  },
  {
    id: "confirmation-bias",
    name: "Confirmation Bias",
    icon: "🧠",
    description:
      "Selectively seeing only the evidence that supports your trade idea while ignoring contrary signals. You're long, so you only read bullish tweets and ignore the bearish engulfing on the daily.",
    symptoms: [
      "Only looking at lower timeframes after entering a trade (avoiding the daily)",
      "Dismissing indicators that contradict your direction",
      "Seeking out bullish/bearish analyst opinions after entering",
      "Holding losing trades because 'the thesis hasn't played out yet'",
    ],
    solution:
      "Before entry, deliberately make the bear case. Write down: 'Why could this trade fail?' If you can't make a credible bear case, your analysis is incomplete. After entry, check ONLY price vs. your stop/target — nothing else.",
    mantra: "The market is always right. My opinion has zero edge. Only price action matters.",
  },
  {
    id: "loss-aversion",
    name: "Loss Aversion",
    icon: "💸",
    description:
      "The psychological pain of a $100 loss feels 2× worse than the pleasure of a $100 gain. This causes traders to cut winners early and hold losers too long — the exact opposite of good trading.",
    symptoms: [
      "Moving stops further away to avoid the pain of being stopped",
      "Locking in 0.3R profits to avoid seeing the trade turn red",
      "Holding a trade at -5R because 'it might come back'",
      "Feeling disproportionately worse after losses vs. wins",
    ],
    solution:
      "Reframe losses as 'the cost of doing business,' not as failures. A surgeon doesn't consider a difficult surgery a failure — it's the nature of the job. Your job is to execute a process. The outcome of any individual trade is irrelevant.",
    mantra: "Losses are tuition fees for the market. I judge myself on process, not outcomes.",
  },
];

export const TRADING_HACKS: TradingHack[] = [
  {
    id: "mark-levels-sunday",
    title: "Mark Your Levels Every Sunday",
    category: "workflow",
    difficulty: "beginner",
    insight:
      "The most successful traders do their homework before the week starts, not during live trading. Marking levels under pressure leads to recency bias.",
    howToApply:
      "Every Sunday, spend 30 minutes: mark weekly open, prior week high/low, major daily support/resistance, and any key monthly levels on your watchlist assets. These become your 'battle plan' for the week. During live trading, you're only executing — not analyzing.",
    whyItWorks:
      "Pre-market analysis is done with a clear head and no P&L pressure. Intraday analysis is influenced by whether your last trade won or lost. Sunday levels are objective; Monday levels are emotional.",
  },
  {
    id: "trade-less",
    title: "Track Your Win Rate by Trade Count",
    category: "analysis",
    difficulty: "beginner",
    insight:
      "Most traders' win rates are inversely correlated with their daily trade count. The first trade of the day has the highest win rate; the 5th trade has the lowest.",
    howToApply:
      "In your journal, tag each trade as 'Trade 1', 'Trade 2', etc. for the day. After 3 months, calculate your win rate and average R:R for trade 1 vs. trade 2 vs. 3+. You'll almost certainly find that stopping at 2 trades per day dramatically improves results.",
    whyItWorks:
      "The first trade is taken when the setup is perfect (high selectivity). Subsequent trades are often taken from impatience, FOMO, or loss recovery. The data doesn't lie.",
  },
  {
    id: "phantom-trade",
    title: "Phantom Trade Before Changing Your Method",
    category: "mindset",
    difficulty: "intermediate",
    insight:
      "Traders change strategies after a losing streak — right before the strategy would have recovered. A 'phantom trade' period prevents strategy-hopping.",
    howToApply:
      "When a strategy is underperforming, switch to paper trading for 20 trades before abandoning it. If the paper trades would have been profitable, the issue was execution (psychology), not the strategy. If the paper trades also fail, then the strategy needs review.",
    whyItWorks:
      "Most traders abandon edge precisely when it's about to work. Statistical edges go through multi-week drawdowns. Paper trading the strategy in parallel gives objective data to decide.",
  },
  {
    id: "r-multiple-thinking",
    title: "Think in R-Multiples, Not Dollars",
    category: "mindset",
    difficulty: "beginner",
    insight:
      "Thinking in dollars creates emotional reactions. Thinking in R-multiples (risk units) creates psychological distance and consistent decision-making.",
    howToApply:
      "Before any trade, calculate what 1R = in dollars. For a $10,000 account with 1% risk, 1R = $100. A 2R win = +$200. A 1R loss = −$100. Track trades as +2R, +3R, −1R. This removes emotional charge from numbers and focuses your mind on execution quality.",
    whyItWorks:
      "The brain reacts differently to '+$200' vs. '+2R.' The dollar amount triggers emotion; the R-multiple is abstract and analytical. Professional traders almost always think in R-multiples, not dollars.",
  },
  {
    id: "two-trades-same-direction",
    title: "Never Revenge Short AND Long the Same Asset",
    category: "execution",
    difficulty: "beginner",
    insight:
      "Flipping direction within 30 minutes of a stop-out guarantees at least one full loss and often two. The market does not owe you a reversal just because you were wrong.",
    howToApply:
      "After a stop-out, observe the asset for at least 30 minutes before re-entering. If you want to trade the opposite direction, it must have its own valid setup with structure support — not just 'well it went down so it must bounce.'",
    whyItWorks:
      "Stop-outs are often followed by continued moves in the original direction (the trend continues). Immediately flipping means you're playing both sides of a trending move — guaranteed to lose on at least one side.",
  },
  {
    id: "screenshot-before-entry",
    title: "Screenshot Your Chart Before Every Entry",
    category: "workflow",
    difficulty: "beginner",
    insight:
      "After entering a trade, your brain begins justifying it. The pre-entry screenshot captures your unbiased analysis for post-trade review.",
    howToApply:
      "Before clicking the entry button, take a screenshot of the chart with your levels, the pattern, and the trigger visible. Save it to your journal folder with the timestamp. After the trade closes, review the screenshot vs. what actually happened. Were you right about the setup even when wrong about the outcome?",
    whyItWorks:
      "Post-trade charts are almost always edited unconsciously — traders annotate the chart to 'explain' what happened. The pre-entry screenshot prevents revisionist history and allows honest performance review.",
  },
  {
    id: "morning-routine",
    title: "Morning Routine: 15-Minute Market Briefing",
    category: "workflow",
    difficulty: "beginner",
    insight:
      "Walking into a trading session without context is like driving blindfolded. 15 minutes of structured pre-session prep eliminates the most common 'caught off guard' scenarios.",
    howToApply:
      "1. Check BTC dominance direction (rising = altcoins weakening).\n2. Review economic calendar for scheduled events today.\n3. Check daily chart: is price above/below key levels from your Sunday analysis?\n4. Identify the 1–2 best setups forming and their trigger conditions.\n5. Set alerts at key levels — alerts trade, you observe.",
    whyItWorks:
      "Preparation converts reactive trading (responding to what's happening) into proactive trading (executing pre-planned setups). Reactive trading is emotional; proactive trading is mechanical.",
  },
  {
    id: "size-down-uncertainty",
    title: "Half Size on Uncertain Days, Normal Size on Conviction Days",
    category: "execution",
    difficulty: "intermediate",
    insight:
      "Not every day has equal opportunity. Forcing full-size trades on uncertain, choppy days is a direct path to grinding down a winning week's gains.",
    howToApply:
      "Rate your market conviction each morning: 1 (choppy, unclear) to 3 (strong trend, high clarity). On conviction 1 days: trade 50% normal size or don't trade. On conviction 2: normal size. On conviction 3: consider scaling up to 1.5× only after T1 is reached on the first trade.",
    whyItWorks:
      "Size consistency does not equal edge consistency. On choppy days, your edge shrinks because setups fail more often. Reducing size on low-edge days preserves capital for high-edge days.",
  },
];

export const RISK_MANAGEMENT_FORMULAS = [
  {
    id: "position-size",
    name: "Position Size",
    formula: "Position Size = (Account × Risk %) ÷ Stop Distance",
    example: "$10,000 × 1% = $100 max loss. Stop = $500 away. Position = $100 ÷ $500 = 0.2 BTC",
    note: "Always calculate before entry. Risk% should never exceed 2% per trade.",
  },
  {
    id: "rr-ratio",
    name: "Risk-Reward Ratio",
    formula: "R:R = (Target − Entry) ÷ (Entry − Stop)",
    example: "Entry $45,000, Stop $44,000, Target $47,000. R:R = $2,000 ÷ $1,000 = 1:2",
    note: "Minimum 1:2. Best setups are 1:3 or better.",
  },
  {
    id: "break-even-winrate",
    name: "Break-Even Win Rate",
    formula: "Break-Even Win Rate = 1 ÷ (1 + R:R)",
    example: "At 1:2 R:R: 1 ÷ 3 = 33.3% win rate needed to break even",
    note: "At 1:2, you only need to win 34% of trades to be profitable.",
  },
  {
    id: "expectancy",
    name: "Strategy Expectancy",
    formula: "Expectancy = (Win% × Avg Win) − (Loss% × Avg Loss)",
    example: "Win rate 45%, avg win 2R, avg loss 1R: (0.45 × 2) − (0.55 × 1) = 0.9 − 0.55 = +0.35R per trade",
    note: "Positive expectancy over 100+ trades is all you need. Optimize this number, not individual trade outcomes.",
  },
  {
    id: "max-drawdown",
    name: "Max Consecutive Loss Impact",
    formula: "Remaining Capital = Account × (1 − Risk%) ^ Consecutive Losses",
    example:
      "10 consecutive losses at 1% risk: $10,000 × (0.99)^10 = $9,044 (−9.6%). At 5% risk: $10,000 × (0.95)^10 = $5,987 (−40.1%)",
    note: "This formula shows why 1% risk is survivable and 5%+ is not.",
  },
];

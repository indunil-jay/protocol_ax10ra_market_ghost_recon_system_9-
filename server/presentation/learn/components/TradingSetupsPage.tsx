"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { TRADING_SETUPS, type TradingSetup } from "@/presentation/learn/data/trading-setups.data";
import {
  Target,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  TrendingDown,
  Minus,
  BarChart2,
  Clock,
  Zap,
} from "lucide-react";

const CATEGORY_LABELS: Record<TradingSetup["category"], string> = {
  breakout: "Breakout",
  pullback: "Pullback",
  reversal: "Reversal",
  continuation: "Continuation",
  liquidity: "Liquidity",
};

const CATEGORY_COLORS: Record<TradingSetup["category"], string> = {
  breakout: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  pullback: "bg-green-500/10 text-green-400 border-green-500/20",
  reversal: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  continuation: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  liquidity: "bg-red-500/10 text-red-400 border-red-500/20",
};

const DIFFICULTY_COLORS: Record<TradingSetup["difficulty"], string> = {
  beginner: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  intermediate: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  advanced: "bg-red-500/10 text-red-400 border-red-500/20",
};

function BiasIcon({ bias }: { bias: TradingSetup["bias"] }) {
  if (bias === "bullish") return <TrendingUp className="w-3.5 h-3.5 text-green-400" />;
  if (bias === "bearish") return <TrendingDown className="w-3.5 h-3.5 text-red-400" />;
  return <Minus className="w-3.5 h-3.5 text-yellow-400" />;
}

function SetupCard({ setup }: { setup: TradingSetup }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left p-5 hover:bg-gray-800/40 transition-colors"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <BiasIcon bias={setup.bias} />
              <span
                className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full border",
                  CATEGORY_COLORS[setup.category]
                )}
              >
                {CATEGORY_LABELS[setup.category]}
              </span>
              <span
                className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full border",
                  DIFFICULTY_COLORS[setup.difficulty]
                )}
              >
                {setup.difficulty}
              </span>
            </div>
            <h3 className="font-semibold text-white text-base leading-snug mb-1">
              {setup.name}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">{setup.shortDescription}</p>

            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                {setup.timeframes.join(" · ")}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <BarChart2 className="w-3 h-3" />
                {setup.riskReward}
              </div>
            </div>
          </div>
          <div className="shrink-0 mt-1">
            {open ? (
              <ChevronUp className="w-4 h-4 text-gray-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-500" />
            )}
          </div>
        </div>
      </button>

      {/* Expanded content */}
      {open && (
        <div className="border-t border-gray-800 divide-y divide-gray-800/60">
          <Section title="Market Condition" icon="🌊">{setup.marketCondition}</Section>
          <Section title="Setup Rules" icon="📋" pre>{setup.setupRules}</Section>
          <Section title="Entry Trigger" icon="🎯">{setup.entryTrigger}</Section>
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-800/60">
            <Section title="Stop Loss" icon="🛡">{setup.stopLossPlacement}</Section>
            <Section title="Profit Targets" icon="💰" pre>{setup.profitTargets}</Section>
          </div>
          <Section title="Filters & Confirmation" icon="✅" pre>{setup.filters}</Section>
          <Section title="Common Mistakes" icon="⚠" pre>{setup.commonMistakes}</Section>
          <div className="p-5 bg-blue-950/20 border-t border-blue-900/20">
            <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Pro Tip
            </p>
            <p className="text-sm text-blue-200/80 leading-relaxed">{setup.proTip}</p>
          </div>
          <Section title="Real Example" icon="📖">{setup.example}</Section>
        </div>
      )}
    </div>
  );
}

function Section({
  title,
  icon,
  children,
  pre,
}: {
  title: string;
  icon: string;
  children: string;
  pre?: boolean;
}) {
  return (
    <div className="p-5">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
        {icon} {title}
      </p>
      {pre ? (
        <pre className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap font-sans">
          {children}
        </pre>
      ) : (
        <p className="text-sm text-gray-300 leading-relaxed">{children}</p>
      )}
    </div>
  );
}

const CATEGORIES = ["all", ...Object.keys(CATEGORY_LABELS)] as const;

export function TradingSetupsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeDifficulty, setActiveDifficulty] = useState<string>("all");

  const filtered = TRADING_SETUPS.filter((s) => {
    if (activeCategory !== "all" && s.category !== activeCategory) return false;
    if (activeDifficulty !== "all" && s.difficulty !== activeDifficulty) return false;
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <Link href="/learn/indicators" className="hover:text-foreground transition-colors">
            Learn
          </Link>
          <span>/</span>
          <span className="text-foreground">Trading Setups</span>
        </div>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <Target className="w-5 h-5 text-blue-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Trading Setups</h1>
        </div>
        <p className="text-gray-400 leading-relaxed max-w-2xl">
          Complete, actionable trade setups with entry rules, stop placement, targets, and pro tips.
          Each setup includes real examples and the filters that separate high-probability trades from noise.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-gray-700 text-gray-400 hover:text-gray-200 hover:border-gray-500"
              )}
            >
              {cat === "all" ? "All Setups" : CATEGORY_LABELS[cat as TradingSetup["category"]]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 ml-auto">
          {(["all", "beginner", "intermediate", "advanced"] as const).map((diff) => (
            <button
              key={diff}
              onClick={() => setActiveDifficulty(diff)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
                activeDifficulty === diff
                  ? "bg-gray-700 text-white border-gray-600"
                  : "border-gray-700 text-gray-400 hover:text-gray-200 hover:border-gray-500"
              )}
            >
              {diff === "all" ? "All Levels" : diff.charAt(0).toUpperCase() + diff.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-xs text-gray-600 mb-4">
        {filtered.length} setup{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Setup list */}
      <div className="space-y-4">
        {filtered.map((setup) => (
          <SetupCard key={setup.id} setup={setup} />
        ))}
      </div>
    </div>
  );
}

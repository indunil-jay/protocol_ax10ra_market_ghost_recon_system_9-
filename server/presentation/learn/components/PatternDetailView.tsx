import Link from "next/link";
import { ArrowLeft, TrendingUp, TrendingDown, Minus, Eye, Brain, Shield, Target, BookOpen, AlertTriangle, XCircle, Zap } from "lucide-react";
import { SectionBlock } from "./SectionBlock";
import { LearnBadge } from "./LearnBadge";
import { PatternDiagram } from "./diagrams/PatternDiagram";
import { PATTERNS_REGISTRY } from "@/presentation/learn/data/patterns-registry";
import { CATEGORY_META } from "@/domain/market/learn-pattern.types";
import type { LearnPattern } from "@/domain/market/learn-pattern.types";

const BIAS_ICON = {
  bullish: <TrendingUp className="w-5 h-5 text-green-400" />,
  bearish: <TrendingDown className="w-5 h-5 text-red-400" />,
  neutral: <Minus className="w-5 h-5 text-yellow-400" />,
};
const BIAS_GRADIENT = {
  bullish: "from-green-500/10 to-transparent border-green-500/20",
  bearish: "from-red-500/10 to-transparent border-red-500/20",
  neutral: "from-yellow-500/10 to-transparent border-yellow-500/20",
};

export function PatternDetailView({ pattern }: { pattern: LearnPattern }) {
  const related = pattern.relatedPatterns
    .map((id) => PATTERNS_REGISTRY.find((p) => p.id === id))
    .filter(Boolean) as LearnPattern[];

  const catMeta = CATEGORY_META[pattern.category];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <Link href="/learn/patterns" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-200 transition-colors">
        <ArrowLeft className="w-4 h-4" /> All Patterns
      </Link>

      {/* Hero */}
      <div className={`rounded-xl border bg-gradient-to-br ${BIAS_GRADIENT[pattern.bias]} overflow-hidden`}>
        <div className="flex flex-col md:flex-row gap-0">
          <div className="md:w-72 shrink-0 bg-[#0b0e14] border-b md:border-b-0 md:border-r border-gray-800/60">
            <div className="aspect-[7/4] p-2">
              <PatternDiagram pattern={pattern} className="w-full h-full" />
            </div>
          </div>
          <div className="flex-1 p-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-gray-500 font-medium">{catMeta.icon} {catMeta.label}</span>
            </div>
            <div className="flex items-center gap-3 mb-3">
              {BIAS_ICON[pattern.bias]}
              <h1 className="text-2xl font-bold text-white">{pattern.name}</h1>
            </div>
            <p className="text-gray-300 text-base leading-relaxed mb-4">{pattern.shortDescription}</p>
            <div className="flex flex-wrap gap-2">
              <LearnBadge variant="bias" value={pattern.bias} />
              <LearnBadge variant="reliability" value={pattern.reliability} />
            </div>
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Signal", value: pattern.bias.charAt(0).toUpperCase() + pattern.bias.slice(1) },
          { label: "Category", value: catMeta.label },
          { label: "Reliability", value: pattern.reliability.charAt(0).toUpperCase() + pattern.reliability.slice(1) },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-lg border border-gray-800 bg-gray-900/50 p-4 text-center">
            <div className="text-xs text-gray-500 mb-1">{label}</div>
            <div className="text-sm font-semibold text-gray-100">{value}</div>
          </div>
        ))}
      </div>

      <SectionBlock title="Market Psychology" icon={<Brain className="w-4 h-4" />} accent="purple">{pattern.psychology}</SectionBlock>
      <SectionBlock title="How to Identify It" icon={<Eye className="w-4 h-4" />} accent="blue">{pattern.detectionRules}</SectionBlock>
      <SectionBlock title="Entry Confirmation" icon={<Target className="w-4 h-4" />} accent={pattern.bias === "bullish" ? "green" : pattern.bias === "bearish" ? "red" : "yellow"}>{pattern.entryConfirmation}</SectionBlock>

      <div className="grid md:grid-cols-2 gap-4">
        <SectionBlock title="Stop Loss Placement" icon={<Shield className="w-4 h-4" />} accent="red">{pattern.stopLoss}</SectionBlock>
        <SectionBlock title="Profit Target" icon={<TrendingUp className="w-4 h-4" />} accent="green">{pattern.profitTarget}</SectionBlock>
      </div>

      <SectionBlock title="Real-World Example" icon={<BookOpen className="w-4 h-4" />} accent="default">{pattern.exampleDescription}</SectionBlock>
      <SectionBlock title="Common Mistakes" icon={<XCircle className="w-4 h-4" />} accent="red">{pattern.commonMistakes}</SectionBlock>

      {pattern.tricks && (
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-blue-400 mb-3">
            <Zap className="w-4 h-4" /> Pro Tricks &amp; Advanced Tips
          </h3>
          <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">{pattern.tricks}</div>
        </div>
      )}

      <div className="flex gap-3 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-4">
        <AlertTriangle className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
        <p className="text-sm text-yellow-200/80 leading-relaxed">
          <strong className="text-yellow-400">Key Rule:</strong> No pattern is a guaranteed trade. Always confirm with volume, a supporting indicator, and a key S/R level. Risk no more than 1–2% of your account per trade.
        </p>
      </div>

      {related.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-100 mb-4">Related Patterns</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {related.map((p) => (
              <Link key={p.id} href={`/learn/patterns/${p.id}`}
                className="group flex flex-col rounded-xl border border-gray-800 bg-gray-900/50 hover:border-gray-600 hover:bg-gray-900 transition-all overflow-hidden">
                <div className="bg-[#0b0e14] border-b border-gray-800/60">
                  <div className="aspect-[7/3.5]"><PatternDiagram pattern={p} className="w-full h-full" /></div>
                </div>
                <div className="p-3">
                  <p className="text-sm font-semibold text-gray-200 group-hover:text-white">{p.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{p.shortDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

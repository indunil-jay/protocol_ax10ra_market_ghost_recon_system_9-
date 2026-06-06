import Link from "next/link";
import { ArrowLeft, Calculator, Lightbulb, Clock, ArrowRight, Shield, LogOut, AlertTriangle, BookOpen } from "lucide-react";
import { SectionBlock } from "./SectionBlock";
import { LearnBadge } from "./LearnBadge";
import { IndicatorCard } from "./IndicatorCard";
import { INDICATORS } from "@/presentation/learn/data/indicators.data";
import type { IndicatorContent } from "@/domain/market/indicator.types";

interface Props {
  indicator: IndicatorContent;
}

const CATEGORY_ACCENT: Record<IndicatorContent["category"], "purple" | "blue" | "yellow" | "default"> = {
  momentum: "purple",
  trend: "blue",
  volatility: "yellow",
  volume: "default",
};

export function IndicatorDetailView({ indicator }: Props) {
  const related = indicator.relatedIndicators
    .map((id) => INDICATORS.find((i) => i.id === id))
    .filter(Boolean) as IndicatorContent[];

  const accent = CATEGORY_ACCENT[indicator.category];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">

      {/* Back */}
      <Link
        href="/learn/indicators"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-200 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        All Indicators
      </Link>

      {/* Hero */}
      <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">{indicator.name}</h1>
            <p className="text-gray-300 text-base leading-relaxed max-w-2xl">
              {indicator.shortDescription}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <LearnBadge variant="category" value={indicator.category} />
            {Object.entries(indicator.defaultParams).map(([k, v]) => (
              <span key={k} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono bg-gray-800 text-gray-400 border border-gray-700">
                {k}: {v}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Formula */}
      <div className="rounded-lg border border-gray-700 bg-gray-950 p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-3">
          <Calculator className="w-4 h-4" />
          Formula
        </h3>
        <pre className="text-sm text-green-300 font-mono leading-relaxed whitespace-pre-wrap">{indicator.formula}</pre>
      </div>

      {/* Explanation */}
      <SectionBlock title="How It's Calculated" icon={<BookOpen className="w-4 h-4" />} accent={accent}>
        {indicator.explanation}
      </SectionBlock>

      {/* How It Works */}
      <SectionBlock title="Reading the Indicator" icon={<Lightbulb className="w-4 h-4" />} accent="blue">
        {indicator.howItWorks}
      </SectionBlock>

      {/* When to Use */}
      <SectionBlock title="When to Use It" icon={<Clock className="w-4 h-4" />} accent={accent}>
        {indicator.whenToUse}
      </SectionBlock>

      {/* Entry + Exit side by side */}
      <div className="grid md:grid-cols-2 gap-4">
        <SectionBlock title="Entry Strategy" icon={<ArrowRight className="w-4 h-4" />} accent="green">
          {indicator.entryStrategy}
        </SectionBlock>
        <SectionBlock title="Exit Strategy" icon={<LogOut className="w-4 h-4" />} accent="red">
          {indicator.exitStrategy}
        </SectionBlock>
      </div>

      {/* Risk Management */}
      <SectionBlock title="Risk Management" icon={<Shield className="w-4 h-4" />} accent="yellow">
        {indicator.riskManagement}
      </SectionBlock>

      {/* Limitations */}
      <SectionBlock title="Limitations & Pitfalls" icon={<AlertTriangle className="w-4 h-4" />} accent="default">
        {indicator.limitations}
      </SectionBlock>

      {/* Warning */}
      <div className="flex gap-3 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-4">
        <AlertTriangle className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
        <p className="text-sm text-yellow-200/80 leading-relaxed">
          <strong className="text-yellow-400">Remember:</strong> No indicator works perfectly on its own.
          Combine indicators from different categories (e.g., a momentum indicator + a volume indicator + price action)
          to build high-probability setups. More signals aligned = higher confidence trade.
        </p>
      </div>

      {/* Related Indicators */}
      {related.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-100 mb-4">Related Indicators</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {related.map((i) => (
              <IndicatorCard key={i.id} indicator={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

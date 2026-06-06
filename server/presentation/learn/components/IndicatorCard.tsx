import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LearnBadge } from "./LearnBadge";
import type { IndicatorContent } from "@/domain/market/indicator.types";

interface Props {
  indicator: IndicatorContent;
}

const CATEGORY_ICON: Record<IndicatorContent["category"], string> = {
  momentum: "⚡",
  trend: "📈",
  volatility: "🌊",
  volume: "📊",
};

export function IndicatorCard({ indicator }: Props) {
  return (
    <Link
      href={`/learn/indicators/${indicator.id}`}
      className="group flex flex-col gap-3 rounded-xl border border-gray-800 bg-gray-900/50 p-5 hover:border-gray-600 hover:bg-gray-900 transition-all duration-150"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{CATEGORY_ICON[indicator.category]}</span>
          <h3 className="text-base font-semibold text-gray-100 group-hover:text-white">
            {indicator.name}
          </h3>
        </div>
        <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 shrink-0 mt-0.5 transition-colors" />
      </div>

      <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
        {indicator.shortDescription}
      </p>

      <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
        <LearnBadge variant="category" value={indicator.category} />
        {Object.entries(indicator.defaultParams).slice(0, 2).map(([k, v]) => (
          <span key={k} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono bg-gray-800 text-gray-400 border border-gray-700">
            {k}: {v}
          </span>
        ))}
      </div>
    </Link>
  );
}

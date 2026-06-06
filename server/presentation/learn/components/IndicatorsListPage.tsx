"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { IndicatorCard } from "./IndicatorCard";
import { INDICATORS } from "@/presentation/learn/data/indicators.data";
import type { IndicatorContent } from "@/domain/market/indicator.types";

type CategoryFilter = IndicatorContent["category"] | "all";

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: "All Categories",
  momentum: "⚡ Momentum",
  trend: "📈 Trend",
  volatility: "🌊 Volatility",
  volume: "📊 Volume",
};

export function IndicatorsListPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const filtered = useMemo(() => {
    return INDICATORS.filter((ind) => {
      const matchCat = category === "all" || ind.category === category;
      const matchSearch =
        !search ||
        ind.name.toLowerCase().includes(search.toLowerCase()) ||
        ind.shortDescription.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, category]);

  const grouped = useMemo(() => {
    const cats: IndicatorContent["category"][] = ["momentum", "trend", "volatility", "volume"];
    return cats
      .map((cat) => ({
        cat,
        items: filtered.filter((i) => i.category === cat),
      }))
      .filter(({ items }) => items.length > 0);
  }, [filtered]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Technical Indicators</h1>
        <p className="text-gray-400 text-base max-w-2xl">
          Deep-dive into the most important technical indicators. Learn the formula, interpretation, entry/exit strategies,
          and exactly when each indicator works — and when it doesn't.
        </p>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {(["momentum", "trend", "volatility", "volume"] as const).map((cat) => {
          const count = INDICATORS.filter((i) => i.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setCategory(category === cat ? "all" : cat)}
              className={`rounded-xl border p-4 text-left transition-all ${
                category === cat
                  ? "border-blue-500/50 bg-blue-500/10"
                  : "border-gray-800 bg-gray-900/50 hover:border-gray-600"
              }`}
            >
              <div className="text-2xl mb-1">{CATEGORY_LABELS[cat].split(" ")[0]}</div>
              <div className="text-xs font-medium text-gray-300 capitalize">{cat}</div>
              <div className="text-xs text-gray-500">{count} indicator{count !== 1 ? "s" : ""}</div>
            </button>
          );
        })}
      </div>

      {/* Search + filter bar */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search indicators..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gray-500"
          />
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {(["all", "momentum", "trend", "volatility", "volume"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                category === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:text-gray-200 border border-gray-700"
              }`}
            >
              {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-500">{filtered.length} indicator{filtered.length !== 1 ? "s" : ""} found</p>

      {/* Grouped results */}
      {grouped.map(({ cat, items }) => (
        <section key={cat}>
          <h2 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
            {CATEGORY_LABELS[cat]}
            <span className="text-xs text-gray-500 font-normal">({items.length})</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((ind) => <IndicatorCard key={ind.id} indicator={ind} />)}
          </div>
        </section>
      ))}

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          No indicators match your search.
        </div>
      )}
    </div>
  );
}

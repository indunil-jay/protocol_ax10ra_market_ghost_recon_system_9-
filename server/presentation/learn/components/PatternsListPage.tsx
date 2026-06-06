"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import { PatternsSidebar } from "./PatternsSidebar";
import { PatternDiagram } from "./diagrams/PatternDiagram";
import { LearnBadge } from "./LearnBadge";
import { PATTERNS_REGISTRY } from "@/presentation/learn/data/patterns-registry";
import { CATEGORY_META } from "@/domain/market/learn-pattern.types";
import type { PatternCategory } from "@/domain/market/learn-pattern.types";
import type { LearnPattern } from "@/domain/market/learn-pattern.types";
import { cn } from "@/lib/utils";

const BIAS_ARROW = { bullish: "↑", bearish: "↓", neutral: "↔" };
const BIAS_COLOR = { bullish: "text-green-400", bearish: "text-red-400", neutral: "text-yellow-400" };

function PatternCard({ p }: { p: LearnPattern }) {
  return (
    <Link
      href={`/learn/patterns/${p.id}`}
      className="group flex flex-col rounded-xl border border-gray-800 bg-gray-900/50 hover:border-gray-600 hover:bg-gray-900 transition-all duration-150 overflow-hidden"
    >
      <div className="bg-[#0b0e14] border-b border-gray-800/60">
        <div className="aspect-[7/3.5]">
          <PatternDiagram pattern={p} className="w-full h-full" />
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className={`text-base font-bold mr-1.5 ${BIAS_COLOR[p.bias]}`}>{BIAS_ARROW[p.bias]}</span>
            <span className="text-sm font-semibold text-gray-100 group-hover:text-white">{p.name}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{p.shortDescription}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          <LearnBadge variant="bias" value={p.bias} />
          <LearnBadge variant="reliability" value={p.reliability} />
        </div>
      </div>
    </Link>
  );
}

export function PatternsListPage() {
  const [cat, setCat] = useState<PatternCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [bias, setBias] = useState<"all" | "bullish" | "bearish" | "neutral">("all");

  const filtered = useMemo(() => {
    return PATTERNS_REGISTRY.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (bias !== "all" && p.bias !== bias) return false;
      if (search) {
        const q = search.toLowerCase();
        return p.name.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q);
      }
      return true;
    });
  }, [cat, bias, search]);

  // Group by category for "all" view
  const grouped = useMemo(() => {
    if (cat !== "all") return null;
    const seen = new Set<string>();
    const groups: { cat: PatternCategory; items: LearnPattern[] }[] = [];
    for (const p of filtered) {
      if (!seen.has(p.category)) {
        seen.add(p.category);
        groups.push({ cat: p.category, items: [] });
      }
      groups.find((g) => g.cat === p.category)!.items.push(p);
    }
    return groups;
  }, [cat, filtered]);

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <PatternsSidebar selected={cat} onSelect={setCat} />

      {/* Main */}
      <div className="flex-1 min-w-0 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">

          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              {cat === "all" ? "All Patterns" : CATEGORY_META[cat].label}
            </h1>
            <p className="text-sm text-gray-400">
              {cat === "all"
                ? `${PATTERNS_REGISTRY.length} patterns across candlestick, chart, harmonic, and price action`
                : CATEGORY_META[cat].description}
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[180px] max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search patterns..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gray-500"
              />
            </div>
            <div className="flex gap-1.5">
              {(["all", "bullish", "bearish", "neutral"] as const).map((b) => (
                <button key={b} onClick={() => setBias(b)}
                  className={cn("px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                    bias === b ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:text-gray-200 border border-gray-700"
                  )}>
                  {b === "all" ? "All" : b.charAt(0).toUpperCase() + b.slice(1)}
                </button>
              ))}
            </div>
            <span className="text-xs text-gray-500">{filtered.length} patterns</span>
          </div>

          {/* Grid — grouped when "all", flat when filtered */}
          {cat !== "all" || search || bias !== "all" ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((p) => <PatternCard key={p.id} p={p} />)}
            </div>
          ) : grouped ? (
            grouped.map(({ cat: gcat, items }) => (
              <section key={gcat}>
                <h2 className="text-base font-semibold text-gray-300 mb-3 flex items-center gap-2">
                  <span>{CATEGORY_META[gcat].icon}</span>
                  {CATEGORY_META[gcat].label}
                  <span className="text-xs text-gray-600 font-normal">({items.length})</span>
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((p) => <PatternCard key={p.id} p={p} />)}
                </div>
              </section>
            ))
          ) : null}

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-500">No patterns match your filters.</div>
          )}
        </div>
      </div>
    </div>
  );
}

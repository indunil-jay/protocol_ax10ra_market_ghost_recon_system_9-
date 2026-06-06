"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PatternCategory } from "@/domain/market/learn-pattern.types";
import { PARENT_GROUPS, CATEGORY_META } from "@/domain/market/learn-pattern.types";
import { PATTERNS_REGISTRY } from "@/presentation/learn/data/patterns-registry";

interface Props {
  selected: PatternCategory | "all";
  onSelect: (cat: PatternCategory | "all") => void;
}

const countsByCategory = Object.fromEntries(
  (Object.keys(CATEGORY_META) as PatternCategory[]).map((cat) => [
    cat,
    PATTERNS_REGISTRY.filter((p) => p.category === cat).length,
  ])
);
const total = PATTERNS_REGISTRY.length;

export function PatternsSidebar({ selected, onSelect }: Props) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    candlestick: true,
    chart: true,
    harmonic: true,
    "price-action": true,
  });

  const toggle = (key: string) => setExpanded((e) => ({ ...e, [key]: !e[key] }));

  return (
    <aside className="w-56 shrink-0 bg-gray-950 border-r border-gray-800 flex flex-col">
      <div className="p-3 border-b border-gray-800">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500 mb-2">Patterns</p>
        <button
          onClick={() => onSelect("all")}
          className={cn(
            "w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-sm transition-colors",
            selected === "all"
              ? "bg-blue-600 text-white font-medium"
              : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
          )}
        >
          <span>All Patterns</span>
          <span className="text-xs tabular-nums opacity-70">{total}</span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {PARENT_GROUPS.map((group) => (
          <div key={group.key}>
            <button
              onClick={() => toggle(group.key)}
              className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-gray-200 transition-colors"
            >
              <span>{group.icon}</span>
              <span className="flex-1 text-left">{group.label}</span>
              {expanded[group.key]
                ? <ChevronDown className="w-3 h-3" />
                : <ChevronRight className="w-3 h-3" />}
            </button>

            {expanded[group.key] && (
              <div className="ml-2 mt-0.5 space-y-0.5">
                {group.categories.map((cat) => {
                  const meta = CATEGORY_META[cat];
                  const count = countsByCategory[cat] ?? 0;
                  const active = selected === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => onSelect(cat)}
                      className={cn(
                        "w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-sm transition-colors",
                        active
                          ? "bg-blue-600/90 text-white font-medium"
                          : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                      )}
                    >
                      <span className="truncate">{meta.label}</span>
                      <span className="text-xs tabular-nums opacity-70 ml-1">{count}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}

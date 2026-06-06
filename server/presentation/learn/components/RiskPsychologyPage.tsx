"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  RISK_RULES,
  PSYCHOLOGY_TRAPS,
  TRADING_HACKS,
  RISK_MANAGEMENT_FORMULAS,
} from "@/presentation/learn/data/risk-psychology.data";
import { Brain, ShieldCheck, Lightbulb, Calculator, ChevronDown, ChevronUp } from "lucide-react";

type Tab = "rules" | "psychology" | "hacks" | "formulas";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "rules", label: "Risk Rules", icon: ShieldCheck },
  { id: "psychology", label: "Psychology", icon: Brain },
  { id: "hacks", label: "Pro Hacks", icon: Lightbulb },
  { id: "formulas", label: "Formulas", icon: Calculator },
];

const HACK_CATEGORY_COLORS: Record<string, string> = {
  execution: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  mindset: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  analysis: "bg-green-500/10 text-green-400 border-green-500/20",
  workflow: "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

function ExpandableCard({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-800/30 transition-colors"
      >
        <span className="font-semibold text-white text-sm">{title}</span>
        {open ? <ChevronUp className="w-4 h-4 text-gray-500 shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />}
      </button>
      {open && <div className="border-t border-gray-800">{children}</div>}
    </div>
  );
}

export function RiskPsychologyPage() {
  const [activeTab, setActiveTab] = useState<Tab>("rules");

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <Link href="/learn/indicators" className="hover:text-foreground transition-colors">
            Learn
          </Link>
          <span>/</span>
          <span className="text-foreground">Risk &amp; Psychology</span>
        </div>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
            <Brain className="w-5 h-5 text-purple-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Risk &amp; Trading Psychology</h1>
        </div>
        <p className="text-gray-400 leading-relaxed max-w-2xl">
          90% of traders fail because of risk management and psychology — not because of bad entries.
          Master these concepts and you will be in the top 10%.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-900 border border-gray-800 rounded-lg w-fit mb-8 flex-wrap">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
              activeTab === id
                ? "bg-gray-700 text-white"
                : "text-gray-500 hover:text-gray-300"
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Risk Rules */}
      {activeTab === "rules" && (
        <div className="space-y-4">
          {RISK_RULES.map((rule, i) => (
            <ExpandableCard key={rule.id} title={rule.rule} defaultOpen={i === 0}>
              <div className="divide-y divide-gray-800/60">
                <div className="p-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Why This Rule Exists</p>
                  <p className="text-sm text-gray-300 leading-relaxed">{rule.why}</p>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">How to Apply It</p>
                  <p className="text-sm text-gray-300 leading-relaxed">{rule.howTo}</p>
                </div>
                <div className="p-5 bg-gray-800/30">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Example</p>
                  <p className="text-sm text-gray-400 leading-relaxed">{rule.example}</p>
                </div>
              </div>
            </ExpandableCard>
          ))}
        </div>
      )}

      {/* Psychology */}
      {activeTab === "psychology" && (
        <div className="space-y-4">
          {PSYCHOLOGY_TRAPS.map((trap) => (
            <div key={trap.id} className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden">
              <div className="p-5 border-b border-gray-800">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{trap.icon}</span>
                  <h3 className="font-bold text-white">{trap.name}</h3>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{trap.description}</p>
              </div>

              <div className="p-5 border-b border-gray-800">
                <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3">Symptoms</p>
                <ul className="space-y-1.5">
                  {trap.symptoms.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="text-red-500 mt-0.5">•</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 border-b border-gray-800">
                <p className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-2">The Fix</p>
                <p className="text-sm text-gray-300 leading-relaxed">{trap.solution}</p>
              </div>

              <div className="p-4 bg-gray-800/40">
                <p className="text-xs text-gray-500 italic">💬 &ldquo;{trap.mantra}&rdquo;</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pro Hacks */}
      {activeTab === "hacks" && (
        <div className="space-y-4">
          {TRADING_HACKS.map((hack) => (
            <div key={hack.id} className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden">
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-bold text-white">{hack.title}</h3>
                  <span
                    className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full border shrink-0",
                      HACK_CATEGORY_COLORS[hack.category]
                    )}
                  >
                    {hack.category}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-yellow-400 uppercase tracking-wider mb-1.5">
                    💡 The Insight
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed">{hack.insight}</p>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1.5">
                    🔧 How to Apply
                  </p>
                  <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">{hack.howToApply}</p>
                </div>

                <div className="rounded-lg bg-gray-800/50 p-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Why It Works</p>
                  <p className="text-sm text-gray-400 leading-relaxed">{hack.whyItWorks}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Formulas */}
      {activeTab === "formulas" && (
        <div className="space-y-4">
          {RISK_MANAGEMENT_FORMULAS.map((f) => (
            <div key={f.id} className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden">
              <div className="p-5 border-b border-gray-800">
                <h3 className="font-bold text-white mb-3">{f.name}</h3>
                <div className="rounded-lg bg-gray-950 border border-gray-800 p-4 font-mono text-sm text-green-400">
                  {f.formula}
                </div>
              </div>
              <div className="p-5 border-b border-gray-800">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Example</p>
                <p className="text-sm text-gray-300 leading-relaxed">{f.example}</p>
              </div>
              <div className="px-5 py-3 bg-yellow-950/10 border-t border-yellow-900/20">
                <p className="text-xs text-yellow-400/80">⚠ {f.note}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

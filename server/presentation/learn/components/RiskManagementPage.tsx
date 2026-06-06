"use client";

import Link from "next/link";
import { RISK_RULES, RISK_MANAGEMENT_FORMULAS } from "@/presentation/learn/data/risk-psychology.data";
import { ShieldCheck } from "lucide-react";

export function RiskManagementPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <Link href="/learn/indicators" className="hover:text-foreground transition-colors">
            Learn
          </Link>
          <span>/</span>
          <span className="text-foreground">Risk Management</span>
        </div>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20">
            <ShieldCheck className="w-5 h-5 text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Risk Management</h1>
        </div>
        <p className="text-gray-400 leading-relaxed max-w-2xl">
          The rules that keep you in the game. A trader with a mediocre strategy and excellent risk
          management will outlast a trader with a great strategy and poor risk management. Every time.
        </p>
      </div>

      {/* Rules */}
      <div className="space-y-4 mb-10">
        {RISK_RULES.map((rule) => (
          <div
            key={rule.id}
            className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden"
          >
            <div className="p-5 border-b border-gray-800">
              <div className="flex items-start gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <h3 className="font-bold text-white text-sm leading-snug">{rule.rule}</h3>
              </div>
            </div>
            <div className="divide-y divide-gray-800/60">
              <div className="p-5">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Why</p>
                <p className="text-sm text-gray-300 leading-relaxed">{rule.why}</p>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">How to Apply</p>
                <p className="text-sm text-gray-300 leading-relaxed">{rule.howTo}</p>
              </div>
              <div className="p-4 bg-gray-800/20">
                <p className="text-xs text-gray-500 leading-relaxed">{rule.example}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Formulas */}
      <h2 className="text-lg font-bold text-white mb-4">Key Formulas</h2>
      <div className="space-y-4">
        {RISK_MANAGEMENT_FORMULAS.map((f) => (
          <div key={f.id} className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden">
            <div className="p-5 border-b border-gray-800">
              <h3 className="font-bold text-white mb-3">{f.name}</h3>
              <div className="rounded-lg bg-gray-950 border border-gray-800 p-4 font-mono text-sm text-green-400">
                {f.formula}
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-400">{f.example}</p>
            </div>
            <div className="px-4 py-3 bg-yellow-950/10 border-t border-yellow-900/20">
              <p className="text-xs text-yellow-400/80">⚠ {f.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

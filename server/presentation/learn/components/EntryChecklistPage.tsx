"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ENTRY_CHECKLIST,
  DECISION_FRAMEWORKS,
} from "@/presentation/learn/data/entry-checklist.data";
import {
  ClipboardList,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  ChevronRight,
} from "lucide-react";

const PHASE_COLORS: Record<string, string> = {
  blue: "border-blue-500/30 bg-blue-500/5",
  purple: "border-purple-500/30 bg-purple-500/5",
  green: "border-green-500/30 bg-green-500/5",
  red: "border-red-500/30 bg-red-500/5",
  yellow: "border-yellow-500/30 bg-yellow-500/5",
};

const PHASE_HEADER_COLORS: Record<string, string> = {
  blue: "text-blue-400",
  purple: "text-purple-400",
  green: "text-green-400",
  red: "text-red-400",
  yellow: "text-yellow-400",
};

function StepRow({ step, index }: { step: { id: string; label: string; description: string; passCondition: string; failAction: string }; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900/30 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left flex items-start gap-3 p-4 hover:bg-gray-800/30 transition-colors"
      >
        <span className="mt-0.5 w-5 h-5 rounded-full border border-gray-700 text-gray-600 text-[10px] font-bold flex items-center justify-center shrink-0">
          {index + 1}
        </span>
        <span className="flex-1 text-sm font-medium text-gray-200">{step.label}</span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-gray-600 shrink-0 mt-0.5" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-600 shrink-0 mt-0.5" />
        )}
      </button>

      {open && (
        <div className="border-t border-gray-800 px-4 py-4 space-y-4">
          <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg bg-green-950/20 border border-green-900/30 p-3">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-green-400 mb-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Pass Condition
              </p>
              <p className="text-xs text-gray-300 leading-relaxed">{step.passCondition}</p>
            </div>
            <div className="rounded-lg bg-red-950/20 border border-red-900/30 p-3">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-red-400 mb-1.5">
                <XCircle className="w-3.5 h-3.5" /> If It Fails
              </p>
              <p className="text-xs text-gray-300 leading-relaxed">{step.failAction}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function EntryChecklistPage() {
  const [activeTab, setActiveTab] = useState<"checklist" | "frameworks">("checklist");

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <Link href="/learn/indicators" className="hover:text-foreground transition-colors">
            Learn
          </Link>
          <span>/</span>
          <span className="text-foreground">Entry Checklist</span>
        </div>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/20">
            <ClipboardList className="w-5 h-5 text-green-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Entry Decision Checklist</h1>
        </div>
        <p className="text-gray-400 leading-relaxed max-w-2xl">
          A structured, 5-phase decision framework used before every trade. Professionals don't rely
          on gut — they follow a repeatable process. Work through each phase before clicking the entry button.
        </p>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1 p-1 bg-gray-900 border border-gray-800 rounded-lg w-fit mb-8">
        <button
          onClick={() => setActiveTab("checklist")}
          className={cn(
            "px-4 py-1.5 rounded-md text-sm font-medium transition-colors",
            activeTab === "checklist"
              ? "bg-gray-700 text-white"
              : "text-gray-500 hover:text-gray-300"
          )}
        >
          Pre-Entry Checklist
        </button>
        <button
          onClick={() => setActiveTab("frameworks")}
          className={cn(
            "px-4 py-1.5 rounded-md text-sm font-medium transition-colors",
            activeTab === "frameworks"
              ? "bg-gray-700 text-white"
              : "text-gray-500 hover:text-gray-300"
          )}
        >
          Analysis Frameworks
        </button>
      </div>

      {activeTab === "checklist" && (
        <div className="space-y-6">
          {ENTRY_CHECKLIST.map((phase) => (
            <div
              key={phase.id}
              className={cn(
                "rounded-xl border p-1 overflow-hidden",
                PHASE_COLORS[phase.color]
              )}
            >
              {/* Phase header */}
              <div className="px-5 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{phase.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Phase {phase.phase}
                    </p>
                    <h2
                      className={cn(
                        "text-base font-bold",
                        PHASE_HEADER_COLORS[phase.color]
                      )}
                    >
                      {phase.title}
                    </h2>
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{phase.description}</p>
              </div>

              {/* Steps */}
              <div className="px-3 pb-3 space-y-2">
                {phase.steps.map((step, idx) => (
                  <StepRow key={step.id} step={step} index={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "frameworks" && (
        <div className="space-y-6">
          {DECISION_FRAMEWORKS.map((fw) => (
            <div
              key={fw.id}
              className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden"
            >
              <div className="p-5 border-b border-gray-800">
                <h2 className="text-base font-bold text-white mb-1">{fw.title}</h2>
                <p className="text-sm text-gray-400 leading-relaxed">{fw.description}</p>
                <p className="text-xs text-gray-600 mt-2 flex items-center gap-1">
                  <ClipboardList className="w-3 h-3" /> {fw.timeRequired}
                </p>
              </div>
              <div className="p-5">
                <ol className="space-y-3">
                  {fw.steps.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="text-sm text-gray-300 leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick summary card */}
      <div className="mt-10 rounded-xl border border-gray-700 bg-gray-900/80 p-5">
        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
          <ChevronRight className="w-4 h-4 text-primary" />
          30-Second Pre-Entry Mental Check
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            "HTF trend aligned with my trade?",
            "Trading at a key HTF level?",
            "Clear space to my target?",
            "Structure on entry TF supports trade?",
            "Trigger candle confirmed?",
            "Stop loss at a structural level?",
            "R:R ≥ 1:2?",
            "Position size ≤ 1-2% risk?",
            "No major news in 30 minutes?",
            "Trade logged in journal?",
          ].map((q, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-4 h-4 rounded border border-gray-700 shrink-0" />
              {q}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

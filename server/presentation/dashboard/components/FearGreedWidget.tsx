"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/shared/components/ui/card";
import { Skeleton } from "@/presentation/shared/components/ui/skeleton";
import { useFearGreed } from "@/presentation/dashboard/hooks/useFearGreed";
import { cn } from "@/lib/utils";
import type { FearGreedClassification } from "@/domain/market/market.types";

// ── Color mapping ──────────────────────────────────────────────────────────────

const classificationColors: Record<FearGreedClassification, string> = {
  "Extreme Fear": "text-red-500",
  "Fear": "text-orange-500",
  "Neutral": "text-yellow-500",
  "Greed": "text-green-400",
  "Extreme Greed": "text-green-500",
};

const classificationBg: Record<FearGreedClassification, string> = {
  "Extreme Fear": "from-red-500/20 to-red-500/5",
  "Fear": "from-orange-500/20 to-orange-500/5",
  "Neutral": "from-yellow-500/20 to-yellow-500/5",
  "Greed": "from-green-400/20 to-green-400/5",
  "Extreme Greed": "from-green-500/20 to-green-500/5",
};

// ── SVG arc gauge ──────────────────────────────────────────────────────────────

function GaugeArc({ value }: { value: number }) {
  const size = 120;
  const cx = size / 2;
  const cy = size / 2 + 10;
  const r = 44;
  const startAngle = -210;
  const endAngle = 30;
  const totalAngle = endAngle - startAngle;
  const valueAngle = startAngle + (value / 100) * totalAngle;

  function polarToXY(angle: number, radius: number) {
    const rad = (angle * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  }

  function describeArc(start: number, end: number, radius: number) {
    const s = polarToXY(start, radius);
    const e = polarToXY(end, radius);
    const large = end - start > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${radius} ${radius} 0 ${large} 1 ${e.x} ${e.y}`;
  }

  const needle = polarToXY(valueAngle, r - 8);

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-32 h-32 mx-auto">
      {/* Background arc */}
      <path
        d={describeArc(startAngle, endAngle, r)}
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        className="text-muted/40"
        strokeLinecap="round"
      />
      {/* Value arc — gradient from red→yellow→green */}
      <defs>
        <linearGradient id="fg-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="25%" stopColor="#f97316" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="75%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
      </defs>
      <path
        d={describeArc(startAngle, valueAngle, r)}
        fill="none"
        stroke="url(#fg-grad)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Needle dot */}
      <circle cx={needle.x} cy={needle.y} r="4" fill="white" className="drop-shadow-md" />
      {/* Center value */}
      <text
        x={cx}
        y={cy - 4}
        textAnchor="middle"
        className="fill-foreground font-bold"
        fontSize="18"
        fontWeight="700"
        fontFamily="var(--font-geist-mono)"
      >
        {value}
      </text>
    </svg>
  );
}

// ── Widget ─────────────────────────────────────────────────────────────────────

export function FearGreedWidget() {
  const { data, isLoading } = useFearGreed();

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-semibold text-muted-foreground">
          Fear & Greed Index
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        {isLoading ? (
          <div className="space-y-3 flex flex-col items-center">
            <Skeleton className="w-32 h-32 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
        ) : data ? (
          <div
            className={cn(
              "rounded-lg bg-gradient-to-b p-3",
              classificationBg[data.valueClassification]
            )}
          >
            <GaugeArc value={data.value} />
            <p
              className={cn(
                "text-center text-sm font-bold mt-1",
                classificationColors[data.valueClassification]
              )}
            >
              {data.valueClassification}
            </p>
            <div className="flex justify-between text-[10px] text-muted-foreground mt-2 px-1">
              <span>Extreme Fear</span>
              <span>Extreme Greed</span>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-6">Unavailable</p>
        )}
      </CardContent>
    </Card>
  );
}

"use client";

import { Card, CardContent } from "@/presentation/shared/components/ui/card";
import { Skeleton } from "@/presentation/shared/components/ui/skeleton";
import { Progress } from "@/presentation/shared/components/ui/progress";
import { formatVolume, formatPercent } from "@/application/shared/formatters";
import { useMarketOverview } from "@/presentation/dashboard/hooks/useMarketOverview";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  TrendingDown,
  BarChart2,
  Bitcoin,
  Activity,
  Globe,
} from "lucide-react";

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  trend,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ElementType;
  trend?: number;
}) {
  const isUp = trend !== undefined && trend >= 0;
  const TrendIcon = isUp ? TrendingUp : TrendingDown;

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1 min-w-0">
            <p className="text-xs text-muted-foreground font-medium">{label}</p>
            <p className="text-xl font-bold font-mono truncate">{value}</p>
            {sub && (
              <p
                className={cn(
                  "text-xs font-medium flex items-center gap-1",
                  trend !== undefined
                    ? isUp
                      ? "price-up"
                      : "price-down"
                    : "text-muted-foreground"
                )}
              >
                {trend !== undefined && <TrendIcon className="w-3 h-3" />}
                {sub}
              </p>
            )}
          </div>
          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
            <Icon className="w-4 h-4 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatCardSkeleton() {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4 space-y-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-3 w-16" />
      </CardContent>
    </Card>
  );
}

export function MarketOverviewCards() {
  const { data, isLoading } = useMarketOverview();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)}
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Market Cap"
        value={formatVolume(data.totalMarketCap)}
        sub={formatPercent(data.marketCapChangePercent24h) + " (24h)"}
        icon={Globe}
        trend={data.marketCapChangePercent24h}
      />
      <StatCard
        label="24h Volume"
        value={formatVolume(data.totalVolume24h)}
        icon={BarChart2}
      />
      <div className="space-y-1">
        <StatCard
          label="BTC Dominance"
          value={`${data.btcDominance.toFixed(1)}%`}
          sub={`ETH ${data.ethDominance.toFixed(1)}%`}
          icon={Bitcoin}
        />
        <div className="px-1">
          <Progress value={data.btcDominance} className="h-1.5" />
        </div>
      </div>
      <StatCard
        label="Active Cryptos"
        value={data.activeCryptocurrencies.toLocaleString()}
        icon={Activity}
      />
    </div>
  );
}

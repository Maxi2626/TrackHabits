import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import type { MetricCard as Metric } from "@/lib/stats-data";

export function MetricCard({ metric }: { metric: Metric }) {
  const Icon = metric.icon;
  const TrendIcon = metric.trend === "up" ? ArrowUpRight : metric.trend === "down" ? ArrowDownRight : Minus;
  const trendClass =
    metric.trend === "up"
      ? "text-primary"
      : metric.trend === "down"
        ? "text-destructive"
        : "text-muted-foreground";

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <TrendIcon className={`h-4 w-4 ${trendClass}`} />
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {metric.label}
      </p>
      <p className="mt-1 text-2xl font-bold text-foreground">{metric.value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{metric.hint}</p>
    </div>
  );
}
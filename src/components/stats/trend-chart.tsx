import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { MONTHLY_TREND } from "@/lib/stats-data";

const config = {
  value: { label: "Cumplimiento", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

export function TrendChart() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <header className="mb-4">
        <h3 className="text-sm font-semibold">Evolución mensual</h3>
        <p className="text-xs text-muted-foreground">Tu progreso global mes a mes</p>
      </header>
      <ChartContainer config={config} className="h-[240px] w-full">
        <AreaChart data={MONTHLY_TREND} margin={{ left: -20, right: 8, top: 8 }}>
          <defs>
            <linearGradient id="fillTrend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#22c55e"
            strokeWidth={2}
            fill="url(#fillTrend)"
          />
        </AreaChart>
      </ChartContainer>
    </section>
  );
}
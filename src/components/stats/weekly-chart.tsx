import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { WEEKLY_COMPLETION } from "@/lib/stats-data";

const config = {
  value: { label: "Cumplimiento", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

export function WeeklyChart() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <header className="mb-4">
        <h3 className="text-sm font-semibold">Cumplimiento semanal</h3>
        <p className="text-xs text-muted-foreground">Porcentaje de hábitos completados por día</p>
      </header>
      <ChartContainer config={config} className="h-[240px] w-full">
        <BarChart data={WEEKLY_COMPLETION} margin={{ left: -20, right: 8, top: 8 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="day" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="value" fill="var(--color-primary, #22c55e)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </section>
  );
}
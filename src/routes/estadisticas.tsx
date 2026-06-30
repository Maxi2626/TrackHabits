import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/stats/metric-card";
import { WeeklyChart } from "@/components/stats/weekly-chart";
import { TrendChart } from "@/components/stats/trend-chart";
import { HabitBreakdown } from "@/components/stats/habit-breakdown";
import { METRICS } from "@/lib/stats-data";

export const Route = createFileRoute("/estadisticas")({
  head: () => ({
    meta: [
      { title: "Estadísticas — TrackHabits" },
      { name: "description", content: "Visualiza tu progreso y constancia." },
    ],
  }),
  component: EstadisticasPage,
});

function EstadisticasPage() {
  return (
    <AppShell userName="Invitado">
      <div className="mx-auto flex max-w-6xl flex-col gap-5">
        <header>
          <h1 className="text-2xl font-bold tracking-tight">Estadísticas</h1>
          <p className="text-sm text-muted-foreground">
            Visualiza tu progreso y descubre tus mejores rachas.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <MetricCard key={m.id} metric={m} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <WeeklyChart />
          <TrendChart />
        </div>

        <HabitBreakdown />
      </div>
    </AppShell>
  );
}
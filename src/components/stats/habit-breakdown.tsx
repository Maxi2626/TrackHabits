import { HABIT_COMPLETION } from "@/lib/stats-data";

export function HabitBreakdown() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <header className="mb-4">
        <h3 className="text-sm font-semibold">Cumplimiento por hábito</h3>
        <p className="text-xs text-muted-foreground">Promedio del mes</p>
      </header>
      <ul className="flex flex-col gap-4">
        {HABIT_COMPLETION.map((h) => (
          <li key={h.name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">{h.name}</span>
              <span className="tabular-nums text-muted-foreground">{h.value}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-500"
                style={{ width: `${h.value}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
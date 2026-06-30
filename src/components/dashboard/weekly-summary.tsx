import { Check } from "lucide-react";
import { WEEK_DAYS } from "@/lib/mock-data";

interface WeeklySummaryProps {
  summary: boolean[];
}

export function WeeklySummary({ summary }: WeeklySummaryProps) {
  const todayIdx = Math.min(summary.length - 1, new Date().getDay() === 0 ? 6 : new Date().getDay() - 1);

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Resumen semanal</h3>
        <span className="text-xs text-muted-foreground">
          {summary.filter(Boolean).length}/7 días
        </span>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {WEEK_DAYS.map((day, i) => {
          const done = summary[i];
          const isToday = i === todayIdx;
          return (
            <div key={day} className="flex flex-col items-center gap-1.5">
              <span className={`text-xs font-medium ${isToday ? "text-primary" : "text-muted-foreground"}`}>
                {day}
              </span>
              <div
                className={`grid h-9 w-9 place-items-center rounded-full border-2 transition-colors ${
                  done
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground"
                }`}
              >
                {done && <Check className="h-4 w-4" strokeWidth={3} />}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
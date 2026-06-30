import { Flame } from "lucide-react";

interface WelcomeCardProps {
  userName: string;
  streakDays: number;
}

export function WelcomeCard({ userName, streakDays }: WelcomeCardProps) {
  // Cálculo del progreso del anillo (objetivo visual 30 días)
  const goal = 30;
  const pct = Math.min(streakDays / goal, 1);
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * pct;

  return (
    <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 overflow-hidden rounded-2xl bg-[var(--gradient-hero)] p-6 text-primary-foreground shadow-[var(--shadow-elevated)]">
      <div className="min-w-0">
        <p className="text-sm font-medium opacity-90">¡Bienvenido de nuevo, {userName}! 👋</p>
        <h2 className="mt-1 text-xl font-bold leading-tight sm:text-2xl">
          Sigue así, la constancia crea resultados.
        </h2>
        <p className="mt-2 text-sm opacity-85">
          Hoy es un buen día para sumar un hábito más a tu racha.
        </p>
      </div>

      <div className="relative grid h-24 w-24 shrink-0 place-items-center">
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="6" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference}`}
          />
        </svg>
        <div className="relative text-center leading-none">
          <div className="flex items-center justify-center gap-1">
            <Flame className="h-3.5 w-3.5" />
            <span className="text-2xl font-extrabold">{streakDays}</span>
          </div>
          <p className="mt-0.5 text-[10px] uppercase tracking-wider opacity-90">días racha</p>
        </div>
      </div>
    </div>
  );
}
import { TrendingUp, Target, Flame, CheckCircle2, type LucideIcon } from "lucide-react";

export interface MetricCard {
  id: string;
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  trend: "up" | "down" | "neutral";
}

export const METRICS: MetricCard[] = [
  { id: "streak", label: "Racha actual", value: "12 días", hint: "+3 vs semana anterior", icon: Flame, trend: "up" },
  { id: "completion", label: "Cumplimiento", value: "82%", hint: "Últimos 30 días", icon: Target, trend: "up" },
  { id: "done", label: "Hábitos completados", value: "146", hint: "Este mes", icon: CheckCircle2, trend: "up" },
  { id: "best", label: "Mejor hábito", value: "Leer", hint: "15 días seguidos", icon: TrendingUp, trend: "neutral" },
];

/** Cumplimiento por día (últimos 7 días) — porcentaje 0-100 */
export const WEEKLY_COMPLETION = [
  { day: "Lun", value: 85 },
  { day: "Mar", value: 92 },
  { day: "Mié", value: 78 },
  { day: "Jue", value: 88 },
  { day: "Vie", value: 95 },
  { day: "Sáb", value: 70 },
  { day: "Dom", value: 60 },
];

/** Evolución mensual del cumplimiento global */
export const MONTHLY_TREND = [
  { month: "Ene", value: 55 },
  { month: "Feb", value: 62 },
  { month: "Mar", value: 68 },
  { month: "Abr", value: 72 },
  { month: "May", value: 78 },
  { month: "Jun", value: 82 },
];

/** Cumplimiento por hábito (radial / barras horizontales) */
export const HABIT_COMPLETION = [
  { name: "Leer", value: 95 },
  { name: "Ejercicio", value: 88 },
  { name: "Dormir", value: 80 },
  { name: "Agua", value: 75 },
  { name: "Meditar", value: 60 },
  { name: "Comer sano", value: 55 },
];
import {
  Dumbbell,
  Droplet,
  BookOpen,
  Sparkles,
  Apple,
  Moon,
  type LucideIcon,
} from "lucide-react";

export interface Habit {
  id: string;
  name: string;
  detail: string;
  icon: LucideIcon;
  streak: number;
  /** Últimos 7 días, true = completado */
  lastWeek: boolean[];
  doneToday: boolean;
}

export const MOCK_HABITS: Habit[] = [
  {
    id: "ejercicio",
    name: "Hacer ejercicio",
    detail: "30 min al día",
    icon: Dumbbell,
    streak: 12,
    lastWeek: [true, true, true, true, true, true, false],
    doneToday: true,
  },
  {
    id: "agua",
    name: "Beber agua",
    detail: "2 litros al día",
    icon: Droplet,
    streak: 8,
    lastWeek: [true, true, true, false, true, true, false],
    doneToday: true,
  },
  {
    id: "leer",
    name: "Leer",
    detail: "20 min al día",
    icon: BookOpen,
    streak: 15,
    lastWeek: [true, true, true, true, true, true, false],
    doneToday: false,
  },
  {
    id: "meditar",
    name: "Meditar",
    detail: "10 min al día",
    icon: Sparkles,
    streak: 6,
    lastWeek: [true, true, false, true, true, false, false],
    doneToday: false,
  },
  {
    id: "comer-sano",
    name: "Comer saludable",
    detail: "5 comidas balanceadas",
    icon: Apple,
    streak: 4,
    lastWeek: [false, true, true, true, false, true, false],
    doneToday: true,
  },
  {
    id: "dormir",
    name: "Dormir 8 horas",
    detail: "Descanso reparador",
    icon: Moon,
    streak: 9,
    lastWeek: [true, true, true, false, true, true, false],
    doneToday: false,
  },
];

export const WEEK_DAYS = ["L", "M", "X", "J", "V", "S", "D"];

/** Resumen semanal global: ¿se completó al menos 1 hábito ese día? */
export const WEEKLY_SUMMARY = [true, true, true, true, true, true, false];
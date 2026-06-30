import { supabase } from "@/integrations/supabase/client";

export interface HabitRow {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  icon: string;
  color: string;
  target_per_week: number;
  created_at: string;
}

export interface HabitLogRow {
  id: string;
  habit_id: string;
  user_id: string;
  log_date: string;
  note: string | null;
}

export async function fetchHabits(): Promise<HabitRow[]> {
  const { data, error } = await supabase
    .from("habits")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as HabitRow[];
}

export async function fetchRecentLogs(days = 30): Promise<HabitLogRow[]> {
  const since = new Date();
  since.setDate(since.getDate() - days);
  const { data, error } = await supabase
    .from("habit_logs")
    .select("*")
    .gte("log_date", since.toISOString().slice(0, 10));
  if (error) throw error;
  return (data ?? []) as HabitLogRow[];
}

export async function createHabit(input: {
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  target_per_week?: number;
}) {
  const { data: userRes } = await supabase.auth.getUser();
  const user = userRes.user;
  if (!user) throw new Error("No autenticado");
  const { data, error } = await supabase
    .from("habits")
    .insert({
      user_id: user.id,
      name: input.name,
      description: input.description ?? null,
      icon: input.icon ?? "Sparkles",
      color: input.color ?? "#22C55E",
      target_per_week: input.target_per_week ?? 7,
    })
    .select()
    .single();
  if (error) throw error;
  return data as HabitRow;
}

export async function deleteHabit(id: string) {
  const { error } = await supabase.from("habits").delete().eq("id", id);
  if (error) throw error;
}

export async function toggleHabitToday(habitId: string, currentlyDone: boolean) {
  const { data: userRes } = await supabase.auth.getUser();
  const user = userRes.user;
  if (!user) throw new Error("No autenticado");
  const today = new Date().toISOString().slice(0, 10);
  if (currentlyDone) {
    const { error } = await supabase
      .from("habit_logs")
      .delete()
      .eq("habit_id", habitId)
      .eq("log_date", today);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("habit_logs")
      .insert({ habit_id: habitId, user_id: user.id, log_date: today });
    if (error && error.code !== "23505") throw error; // unique violation = ya marcado
  }
}

/** Devuelve los últimos 7 días en formato ISO (más antiguo → hoy). */
export function lastNDates(n: number): string[] {
  const out: string[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

/** Calcula racha actual contando días consecutivos hasta hoy con log. */
export function calcStreak(logDates: Set<string>): number {
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    if (logDates.has(iso)) streak++;
    else break;
  }
  return streak;
}

// Mapeo simple de nombre de icono → componente lucide
import {
  Dumbbell,
  Droplet,
  BookOpen,
  Sparkles,
  Apple,
  Moon,
  Brain,
  Heart,
  Pencil,
  Music,
  type LucideIcon,
} from "lucide-react";

export const HABIT_ICONS: Record<string, LucideIcon> = {
  Dumbbell,
  Droplet,
  BookOpen,
  Sparkles,
  Apple,
  Moon,
  Brain,
  Heart,
  Pencil,
  Music,
};

export function iconFor(name: string): LucideIcon {
  return HABIT_ICONS[name] ?? Sparkles;
}
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { WelcomeCard } from "@/components/dashboard/welcome-card";
import { WeeklySummary } from "@/components/dashboard/weekly-summary";
import { HabitsList } from "@/components/dashboard/habits-list";
import { useAuth } from "@/lib/use-auth";
import { fetchRecentLogs, lastNDates, calcStreak } from "@/lib/habits-api";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TrackHabits — Dashboard" },
      { name: "description", content: "Registra tus hábitos, visualiza tu progreso y mejora cada día." },
      { property: "og:title", content: "TrackHabits — Dashboard" },
      { property: "og:description", content: "Tus hábitos. Tu progreso. Tu mejor versión." },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { user } = useAuth();
  const name =
    (user?.user_metadata?.full_name as string | undefined) ??
    user?.email?.split("@")[0] ??
    "Invitado";

  const logsQ = useQuery({ queryKey: ["habit_logs"], queryFn: () => fetchRecentLogs(30) });
  const allDates = new Set((logsQ.data ?? []).map((l) => l.log_date));
  const week = lastNDates(7).map((d) => allDates.has(d));
  const streak = calcStreak(allDates);

  return (
    <AppShell userName={name}>
      <div className="mx-auto flex max-w-5xl flex-col gap-5">
        <WelcomeCard userName={name} streakDays={streak} />
        <WeeklySummary summary={week} />
        <HabitsList />
      </div>
    </AppShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ListChecks } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/habitos")({
  head: () => ({
    meta: [
      { title: "Hábitos — TrackHabits" },
      { name: "description", content: "Gestiona y marca tus hábitos diarios." },
    ],
  }),
  component: HabitosPage,
});

function HabitosPage() {
  return (
    <AppShell userName="Invitado">
      <PagePlaceholder
        icon={ListChecks}
        title="Mis hábitos"
        description="Crea, edita y marca tus hábitos del día."
        step="Paso 2"
      />
    </AppShell>
  );
}
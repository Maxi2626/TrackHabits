import { createFileRoute } from "@tanstack/react-router";
import { User } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/perfil")({
  head: () => ({
    meta: [
      { title: "Perfil — TrackHabits" },
      { name: "description", content: "Tus datos personales e IMC." },
    ],
  }),
  component: PerfilPage,
});

function PerfilPage() {
  return (
    <AppShell userName="Invitado">
      <PagePlaceholder
        icon={User}
        title="Perfil"
        description="Nombre, edad, peso, altura, IMC y fecha de registro."
        step="Paso 4"
      />
    </AppShell>
  );
}
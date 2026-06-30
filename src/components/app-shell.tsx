import { useEffect, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { AppTopbar } from "./app-topbar";
import { useAuth } from "@/lib/use-auth";

interface AppShellProps {
  children: ReactNode;
  userName?: string;
  /** Si es true, redirige a /auth cuando no hay sesión. */
  requireAuth?: boolean;
}

export function AppShell({ children, userName, requireAuth = true }: AppShellProps) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (requireAuth && !loading && !user) navigate({ to: "/auth" });
  }, [requireAuth, loading, user, navigate]);

  const displayName =
    userName ??
    (user?.user_metadata?.full_name as string | undefined) ??
    user?.email?.split("@")[0] ??
    "Invitado";

  if (requireAuth && (loading || !user)) {
    return (
      <div className="grid min-h-screen place-items-center bg-background text-sm text-muted-foreground">
        Cargando…
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <AppTopbar userName={displayName} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
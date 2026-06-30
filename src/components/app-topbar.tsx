import { Bell, Search, LogOut } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "@tanstack/react-router";

interface AppTopbarProps {
  userName?: string;
}

export function AppTopbar({ userName = "Invitado" }: AppTopbarProps) {
  const navigate = useNavigate();
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  };

  return (
    <header className="sticky top-0 z-30 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background/80 px-4 py-3 backdrop-blur">
      <SidebarTrigger />

      <div className="hidden min-w-0 items-center gap-2 rounded-lg bg-muted/60 px-3 py-2 text-sm text-muted-foreground sm:flex">
        <Search className="h-4 w-4 shrink-0" />
        <span className="truncate">Buscar hábitos, estadísticas…</span>
      </div>
      <div className="sm:hidden" />

      <div className="flex shrink-0 items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Notificaciones">
          <Bell className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Cerrar sesión" onClick={handleSignOut}>
          <LogOut className="h-4 w-4" />
        </Button>
        <div className="hidden text-right sm:block">
          <p className="text-xs leading-tight text-muted-foreground">Hola,</p>
          <p className="text-sm font-semibold leading-tight">{userName}</p>
        </div>
        <Avatar className="h-9 w-9 border-2 border-primary/20">
          <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
            {initials || "TH"}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
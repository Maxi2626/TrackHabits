import { useState } from "react";
import { Plus, Flame, Trash2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  fetchHabits,
  fetchRecentLogs,
  toggleHabitToday,
  deleteHabit,
  createHabit,
  iconFor,
  calcStreak,
} from "@/lib/habits-api";
import { triggerN8nEvent } from "@/lib/n8n.functions";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function HabitsList() {
  const qc = useQueryClient();
  const today = new Date().toISOString().slice(0, 10);
  const fireN8n = useServerFn(triggerN8nEvent);

  const habitsQ = useQuery({ queryKey: ["habits"], queryFn: fetchHabits });
  const logsQ = useQuery({ queryKey: ["habit_logs"], queryFn: () => fetchRecentLogs(30) });

  const toggleMut = useMutation({
    mutationFn: ({ id, done }: { id: string; done: boolean }) => toggleHabitToday(id, done),
    onSuccess: (_res, vars) => {
      qc.invalidateQueries({ queryKey: ["habit_logs"] });
      // Fire-and-forget: notifica a n8n cuando se completa un hábito.
            if (!vars.done) {
        const habitName = habitsQ.data?.find((h) => h.id === vars.id)?.name;
        fireN8n({
          data: {
            event: "habit.completed",
            data: { habit_id: vars.id, habit_name: habitName, log_date: today },
          },
        }).catch(() => {});
      }
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Error al actualizar"),
  });

  const deleteMut = useMutation({
    mutationFn: deleteHabit,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["habits"] });
      qc.invalidateQueries({ queryKey: ["habit_logs"] });
      toast.success("Hábito eliminado");
    },
  });

  const habits = habitsQ.data ?? [];
  const logsByHabit = new Map<string, Set<string>>();
  for (const log of logsQ.data ?? []) {
    if (!logsByHabit.has(log.habit_id)) logsByHabit.set(log.habit_id, new Set());
    logsByHabit.get(log.habit_id)!.add(log.log_date);
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <h3 className="truncate text-sm font-semibold">Tus hábitos</h3>
        <NewHabitDialog />
      </div>

      {habitsQ.isLoading && (
        <p className="py-8 text-center text-sm text-muted-foreground">Cargando hábitos…</p>
      )}
      {!habitsQ.isLoading && habits.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          Aún no tienes hábitos. Crea el primero para empezar a registrar tu progreso.
        </p>
      )}

      <ul className="flex flex-col gap-2">
        {habits.map((habit) => {
          const Icon = iconFor(habit.icon);
          const dates = logsByHabit.get(habit.id) ?? new Set<string>();
          const doneToday = dates.has(today);
          const streak = calcStreak(dates);
          return (
            <li
              key={habit.id}
              className={`group grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-xl border p-3 transition-colors ${
                doneToday
                  ? "border-primary/30 bg-primary/5"
                  : "border-border bg-background hover:border-primary/30 hover:bg-muted/40"
              }`}
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{habit.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {habit.description ?? `${habit.target_per_week} veces por semana`}
                </p>
              </div>

              <div className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
                <Flame className="h-3.5 w-3.5 text-primary" />
                <span className="font-bold text-foreground">{streak}</span>
                <span>días</span>
              </div>

              <div className="flex items-center gap-1">
                <Checkbox
                  checked={doneToday}
                  onCheckedChange={() => toggleMut.mutate({ id: habit.id, done: doneToday })}
                  aria-label={`Marcar ${habit.name}`}
                  className="h-6 w-6 rounded-full border-2 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
                  onClick={() => deleteMut.mutate(habit.id)}
                  aria-label={`Eliminar ${habit.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function NewHabitDialog() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [target, setTarget] = useState(7);

  const mut = useMutation({
    mutationFn: () =>
      createHabit({
        name,
        description: description || undefined,
        target_per_week: target,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["habits"] });
      toast.success("Hábito creado");
      setOpen(false);
      setName("");
      setDescription("");
      setTarget(7);
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Error al crear"),
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="shrink-0 text-primary hover:bg-primary/10 hover:text-primary">
          <Plus className="mr-1 h-4 w-4" />
          Añadir hábito
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nuevo hábito</DialogTitle>
        </DialogHeader>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;
            mut.mutate();
          }}
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="h_name">Nombre</Label>
            <Input
              id="h_name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Hacer ejercicio"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="h_desc">Descripción (opcional)</Label>
            <Input
              id="h_desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ej: 30 min al día"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="h_target">Veces por semana</Label>
            <Input
              id="h_target"
              type="number"
              min={1}
              max={7}
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={mut.isPending}>
              {mut.isPending ? "Creando…" : "Crear hábito"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

import type { LucideIcon } from "lucide-react";

interface PagePlaceholderProps {
  icon: LucideIcon;
  title: string;
  description: string;
  step: string;
}

export function PagePlaceholder({ icon: Icon, title, description, step }: PagePlaceholderProps) {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center gap-3">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-bold tracking-tight">{title}</h1>
          <p className="truncate text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center shadow-[var(--shadow-soft)]">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{step}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Esta sección se construirá en el siguiente paso.
        </p>
      </div>
    </div>
  );
}
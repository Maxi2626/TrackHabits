import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Dispara un evento hacia n8n vía un webhook saliente.
 * Configura la URL con el secret N8N_TRIGGER_URL (Project Settings).
 * Si no está configurada, no-op (fire-and-forget seguro).
 */
export const triggerN8nEvent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { event: string; data?: Record<string, unknown> }) => input)
  .handler(async ({ data, context }) => {
    const url = process.env.N8N_TRIGGER_URL;
    if (!url) return { ok: true, skipped: true, reason: "N8N_TRIGGER_URL no configurada" };

    const payload = {
      event: data.event,
      user_id: context.userId,
      data: data.data ?? {},
      sent_at: new Date().toISOString(),
    };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      return { ok: res.ok, status: res.status };
    } catch (e) {
      console.error("[n8n] trigger failed", e);
      return { ok: false, error: e instanceof Error ? e.message : "unknown" };
    }
  });
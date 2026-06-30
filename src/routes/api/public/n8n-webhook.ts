import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "crypto";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Signature",
} as const;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}

export const Route = createFileRoute("/api/public/n8n-webhook")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS }),
      GET: async () =>
        json({ ok: true, service: "trackhabits-n8n-webhook", info: "POST events here" }),
      POST: async ({ request }) => {
        const secret = process.env.N8N_WEBHOOK_SECRET;
        if (!secret) return json({ error: "Webhook secret not configured" }, 500);

        const raw = await request.text();
        const signature = request.headers.get("x-signature") ?? "";
        const expected = createHmac("sha256", secret).update(raw).digest("hex");
        const sig = Buffer.from(signature);
        const exp = Buffer.from(expected);
        if (sig.length !== exp.length || !timingSafeEqual(sig, exp)) {
          return json({ error: "Invalid signature" }, 401);
        }

        let payload: { event?: string; data?: Record<string, unknown> };
        try {
          payload = JSON.parse(raw);
        } catch {
          return json({ error: "Invalid JSON" }, 400);
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        // Supported events:
        // - "habit.log": { user_id, habit_id, log_date?, note? }
        // - "ping": diagnóstico
        switch (payload.event) {
          case "ping":
            return json({ ok: true, pong: true, received_at: new Date().toISOString() });
          case "habit.log": {
            const d = payload.data ?? {};
            const user_id = String(d.user_id ?? "");
            const habit_id = String(d.habit_id ?? "");
            if (!user_id || !habit_id) {
              return json({ error: "user_id y habit_id son requeridos" }, 400);
            }
            const log_date =
              typeof d.log_date === "string" ? d.log_date : new Date().toISOString().slice(0, 10);
            const { error } = await supabaseAdmin.from("habit_logs").insert({
              user_id,
              habit_id,
              log_date,
              note: typeof d.note === "string" ? d.note : null,
            });
            if (error && error.code !== "23505") {
              return json({ error: error.message }, 500);
            }
            return json({ ok: true, event: "habit.log", inserted: true });
          }
          default:
            return json({ error: `Evento no soportado: ${payload.event}` }, 400);
        }
      },
    },
  },
});
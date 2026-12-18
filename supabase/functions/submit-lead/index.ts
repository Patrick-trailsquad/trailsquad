// Receives the public lead forms (call-back, newsletter, waitlist), checks the
// input on the server and forwards it to the matching automation. The
// automation addresses stay on the server and never ship to the browser.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { isAllowedOrigin } from "../_shared/allowedOrigins.ts";

// Set the matching secret to move a form to a new automation address.
const HOOKS = {
  callback: Deno.env.get("ZAPIER_CALLBACK_WEBHOOK_URL") ||
    "https://hooks.zapier.com/hooks/catch/21931910/u13r20b/",
  newsletter: Deno.env.get("ZAPIER_NEWSLETTER_WEBHOOK_URL") ||
    "https://hooks.zapier.com/hooks/catch/21931910/2qxzofy/",
  waitlist: Deno.env.get("ZAPIER_WAITLIST_WEBHOOK_URL") ||
    "https://hooks.zapier.com/hooks/catch/21931910/2l4yeck/",
};

// Waitlists that exist, with the destination name each one reports.
const WAITLISTS: Record<string, string> = {
  hengill27_waitlist: "Hengill Ultra 2027",
  transylvania27_waitlist: "Transylvania 100 2027",
  fyri26_waitlist: "Fyri Trail by Salomon 2027",
  infinite_trails_27_waitlist: "Infinite Trails 2027",
  mallorca_training_waitlist: "Mallorca Træningslejr",
  ilulissat27_waitlist: "Ilulissat Træningslejr 2027",
  la_boucle27_waitlist: "La Boucle de l'Étoile 2027",
};

const email = z.string().trim().email().max(255);
const phone = z.string().trim().regex(/^[+\d][\d\s()-]{5,19}$/);
const name = z.string().trim().min(1).max(100);

const schema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("callback"),
    fullName: name,
    phone,
    destinationPage: z.string().regex(/^\/[A-Za-z0-9_\-/]{0,200}$/),
    destinationName: z.string().trim().min(1).max(200),
  }),
  z.object({
    kind: z.literal("newsletter"),
    email,
    source: z.enum(["footer", "homepage_cta"]),
  }),
  z.object({
    kind: z.literal("waitlist"),
    name,
    phone,
    email,
    source: z.string().refine((s) => Object.hasOwn(WAITLISTS, s), "Unknown waitlist"),
  }),
]);

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return json({ error: "Invalid input", fields: parsed.error.flatten().fieldErrors }, 400);
  }
  const data = parsed.data;
  const now = new Date().toISOString();
  const origin = req.headers.get("origin") || "";
  const triggeredFrom = isAllowedOrigin(origin) ? origin : "";

  let fields: Record<string, string>;
  if (data.kind === "callback") {
    fields = {
      full_name: data.fullName,
      phone_number: data.phone,
      request_type: "call_back_request",
      source: "call_back_modal",
      submitted_at: now,
      triggered_from: triggeredFrom,
      destination_page: data.destinationPage,
      destination_name: data.destinationName,
    };
  } else if (data.kind === "newsletter") {
    fields = data.source === "footer"
      ? { email: data.email, type: "newsletter_signup", timestamp: now, source: "footer" }
      : { email: data.email, source: "homepage_cta", submitted_at: now };
  } else {
    fields = {
      name: data.name,
      phone: data.phone,
      email: data.email,
      source: data.source,
      destination: WAITLISTS[data.source],
      submitted_at: now,
    };
  }

  try {
    const res = await fetch(HOOKS[data.kind], {
      method: "POST",
      body: new URLSearchParams(fields),
    });
    await res.body?.cancel();
    if (!res.ok) {
      console.error("Automation responded", res.status, "for", data.kind);
      return json({ error: "Could not deliver the request" }, 502);
    }
  } catch (err) {
    console.error("Automation error:", (err as Error).message);
    return json({ error: "Could not deliver the request" }, 502);
  }

  return json({ success: true });
});

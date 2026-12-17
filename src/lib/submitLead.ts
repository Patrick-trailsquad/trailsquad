import { supabase } from "@/integrations/supabase/client";

export type LeadSubmission =
  | { kind: "callback"; fullName: string; phone: string; destinationPage: string; destinationName: string }
  | { kind: "newsletter"; email: string; source: "footer" | "homepage_cta" }
  | { kind: "waitlist"; name: string; phone: string; email: string; source: string };

/**
 * Sends a lead form to the backend, which checks it and passes it on to the
 * right automation. Throws when the lead was not delivered.
 */
export const submitLead = async (lead: LeadSubmission): Promise<void> => {
  const { data, error } = await supabase.functions.invoke("submit-lead", { body: lead });
  if (error || !data?.success) {
    throw error ?? new Error("Lead was not delivered");
  }
};

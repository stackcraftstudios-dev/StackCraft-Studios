import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface ContactInquiry {
  name: string;
  email: string;
  business?: string;
  service?: string;
  message: string;
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY
)?.trim();

let client: SupabaseClient | null = null;

if (supabaseUrl && supabaseKey) {
  try {
    client = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    });
  } catch {
    // An incomplete or invalid local configuration should not break the site.
    client = null;
  }
}

export const isSupabaseConfigured = Boolean(client);

/**
 * Store a public project inquiry when Supabase is configured.
 * Returns false when the site is intentionally running in email-draft mode.
 */
export async function submitContactInquiry(inquiry: ContactInquiry) {
  if (!client) return false;

  const { error } = await client.from("contact_submissions").insert({
    name: inquiry.name,
    email: inquiry.email,
    business: inquiry.business || null,
    service: inquiry.service || null,
    message: inquiry.message,
  });

  if (error) throw error;
  return true;
}

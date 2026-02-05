import { createClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client using service role key
 * IMPORTANT: Only use this in server components, server actions, or API routes
 * Never import this in client-side code
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl) {
  console.warn("Missing NEXT_PUBLIC_SUPABASE_URL environment variable");
}

if (!supabaseServiceRoleKey) {
  console.warn("Missing SUPABASE_SERVICE_ROLE_KEY environment variable");
}

/**
 * Create a Supabase client with service role privileges
 * This client bypasses RLS and should only be used server-side
 */
export function createServerClient() {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error(
      "Supabase configuration missing. Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables."
    );
  }

  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

/**
 * Lead data types
 */
export interface LeadData {
  company_name: string;
  contact_name?: string;
  contact_email: string;
  contact_phone?: string;
  service_interest: string;
  sub_services?: string[];
  cargo_data?: Record<string, unknown>;
  route_data?: Record<string, unknown>;
  utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
    content?: string;
    term?: string;
    gclid?: string;
    fbclid?: string;
  };
}

export interface Lead extends LeadData {
  id: string;
  status: string;
  created_at: string;
  updated_at: string;
}

/**
 * Insert a new lead into the database
 */
export async function insertLead(
  data: LeadData
): Promise<{ data: Lead | null; error: Error | null }> {
  try {
    const supabase = createServerClient();

    const { data: lead, error } = await supabase.from("leads").insert([data]).select().single();

    if (error) {
      console.error("Error inserting lead:", error);
      return { data: null, error: new Error(error.message) };
    }

    return { data: lead as Lead, error: null };
  } catch (err) {
    console.error("Error creating Supabase client or inserting lead:", err);
    return {
      data: null,
      error: err instanceof Error ? err : new Error("Unknown error occurred"),
    };
  }
}

/**
 * Check if Supabase is properly configured
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseServiceRoleKey);
}

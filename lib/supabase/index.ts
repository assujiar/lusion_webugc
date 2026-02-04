// Server-side exports only
// Client-side code should not import from this module
export {
  createServerClient,
  insertLead,
  isSupabaseConfigured,
  type LeadData,
  type Lead,
} from "./server";

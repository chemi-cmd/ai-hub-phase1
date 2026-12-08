import { createClient, SupabaseClient } from "@supabase/supabase-js";

const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

/** Names of env vars that are missing or invalid. */
export const missingEnv: string[] = [];
if (!url || !/^https:\/\/.+/.test(url)) missingEnv.push("VITE_SUPABASE_URL");
if (!anonKey) missingEnv.push("VITE_SUPABASE_ANON_KEY");

export const isSupabaseConfigured = missingEnv.length === 0;

/** null when env vars are missing - always check before use. */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;

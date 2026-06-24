import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url || url.trim().length === 0) {
  // eslint-disable-next-line no-console
  console.error("[Supabase] Missing VITE_SUPABASE_URL in environment variables.");
}

if (!anonKey || anonKey.trim().length === 0) {
  // eslint-disable-next-line no-console
  console.error("[Supabase] Missing VITE_SUPABASE_ANON_KEY in environment variables.");
}

export const supabase = createClient(url ?? "", anonKey ?? "", {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
});

import { isSupabaseConfigured, missingEnv } from "../lib/supabaseClient";

export default function EnvWarning() {
  if (isSupabaseConfigured) return null;
  return (
    <div role="alert" className="mb-4 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
      <p className="font-semibold">Configuration error</p>
      <p className="mt-1">Missing or invalid: {missingEnv.join(", ")}. Add them in Netlify → Site configuration → Environment variables, then trigger a new deploy.</p>
    </div>
  );
}

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EnvWarning from "../components/EnvWarning";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

interface Profile {
  id: string;
  full_name: string | null;
  plan: string;
  credits: number;
  created_at: string;
}

export default function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "missing" | "error">("loading");

  useEffect(() => {
    if (!user || !supabase) return;
    const client = supabase;
    let active = true;

    async function load(retry: boolean) {
      const { data, error } = await client
        .from("profiles")
        .select("id, full_name, plan, credits, created_at")
        .eq("id", user!.id)
        .maybeSingle();
      if (!active) return;
      if (error) { setStatus("error"); return; }
      if (data) { setProfile(data as Profile); setStatus("ready"); return; }
      if (retry) { setTimeout(() => active && load(false), 1500); return; }
      setStatus("missing");
    }
    load(true).catch(() => active && setStatus("error"));
    return () => { active = false; };
  }, [user]);

  const name = profile?.full_name || (user?.user_metadata?.full_name as string | undefined) || "there";

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <EnvWarning />
        <h1 className="text-3xl font-bold text-white">Welcome, <span className="gradient-text">{name}</span></h1>
        <p className="mt-1 text-sm text-slate-400">{user?.email}</p>

        {status === "loading" && <p role="status" className="mt-8 text-sm text-slate-400">Loading your profile…</p>}

        {status === "error" && (
          <p role="alert" className="mt-8 rounded-lg border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-300">
            Could not load your profile. Check that Row Level Security allows you to read your own row in the profiles table, then refresh.
          </p>
        )}

        {status === "missing" && (
          <p role="alert" className="mt-8 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-300">
            No profile row was found for your account. The signup trigger may not have run for this user. Try a new account, or check the handle_new_user() trigger in Supabase.
          </p>
        )}

        {status === "ready" && profile && (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="card">
              <p className="text-xs uppercase tracking-wide text-slate-500">Name</p>
              <p className="mt-2 truncate text-lg font-semibold text-white">{profile.full_name || "Not set"}</p>
            </div>
            <div className="card">
              <p className="text-xs uppercase tracking-wide text-slate-500">Plan</p>
              <p className="mt-2 text-lg font-semibold capitalize text-white">{profile.plan}</p>
            </div>
            <div className="card">
              <p className="text-xs uppercase tracking-wide text-slate-500">Credits</p>
              <p className="gradient-text mt-2 text-3xl font-extrabold">{profile.credits}</p>
            </div>
          </div>
        )}

        <div className="card mt-6">
          <h2 className="text-lg font-semibold text-white">AI tools</h2>
          <p className="mt-1 text-sm text-slate-400">The AI tools are coming in the next update.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}

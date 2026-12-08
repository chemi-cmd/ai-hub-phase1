import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import EnvWarning from "../components/EnvWarning";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";
import { friendlyAuthError, isEmail } from "../lib/utils";

export default function Login() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!loading && user) return <Navigate to="/dashboard" replace />;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    const err: Record<string, string> = {};
    if (!isEmail(email)) err.email = "Enter a valid email address.";
    if (!password) err.password = "Enter your password.";
    setErrors(err);
    if (Object.keys(err).length) return;
    if (!supabase) { setFormError("App is not configured. See the configuration error above."); return; }

    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) setFormError(friendlyAuthError(error.message));
      else navigate("/dashboard", { replace: true });
    } catch {
      setFormError(friendlyAuthError("network"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Log in to your AI HUB account.">
      <EnvWarning />
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="you@example.com" />
        <Field label="Password" name="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        <div className="text-right"><Link to="/forgot-password" className="text-sm text-brand-cyan hover:underline">Forgot password?</Link></div>
        {formError && <p role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">{formError}</p>}
        <button type="submit" disabled={busy} className="btn-primary w-full">{busy ? "Logging in…" : "Log in"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">New here? <Link to="/register" className="text-brand-cyan hover:underline">Create an account</Link></p>
    </AuthShell>
  );
}

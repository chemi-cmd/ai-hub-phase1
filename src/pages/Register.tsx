import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import EnvWarning from "../components/EnvWarning";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";
import { friendlyAuthError, isEmail } from "../lib/utils";

export default function Register() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  if (!loading && user) return <Navigate to="/dashboard" replace />;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    setInfo("");
    const err: Record<string, string> = {};
    if (name.trim().length < 2) err.name = "Enter your full name.";
    if (!isEmail(email)) err.email = "Enter a valid email address.";
    if (password.length < 8) err.password = "Use at least 8 characters.";
    if (!agree) err.agree = "Please accept the Terms and Privacy Policy.";
    setErrors(err);
    if (Object.keys(err).length) return;
    if (!supabase) { setFormError("App is not configured. See the configuration error above."); return; }

    setBusy(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { full_name: name.trim() } },
      });
      if (error) setFormError(friendlyAuthError(error.message));
      else if (data.user && data.user.identities?.length === 0) setFormError(friendlyAuthError("already registered"));
      else if (data.session) navigate("/dashboard", { replace: true });
      else setInfo("Account created. Check your email to confirm it, then log in.");
    } catch {
      setFormError(friendlyAuthError("network"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell title="Create your account" subtitle="Start free. No card required.">
      <EnvWarning />
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Full name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="you@example.com" />
        <Field label="Password" name="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        <div>
          <label className="flex items-start gap-2 text-sm text-slate-400">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1" />
            <span>I agree to the <Link to="/terms" className="text-brand-cyan hover:underline">Terms</Link> and <Link to="/privacy" className="text-brand-cyan hover:underline">Privacy Policy</Link>.</span>
          </label>
          {errors.agree && <p className="mt-1 text-xs text-rose-400">{errors.agree}</p>}
        </div>
        {formError && <p role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">{formError}</p>}
        {info && <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">{info}</p>}
        <button type="submit" disabled={busy} className="btn-primary w-full">{busy ? "Creating account…" : "Create account"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">Already registered? <Link to="/login" className="text-brand-cyan hover:underline">Log in</Link></p>
    </AuthShell>
  );
}

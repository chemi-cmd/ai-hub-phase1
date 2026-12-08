import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import { isEmail, PHASE2_NOTICE } from "../lib";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!isEmail(email)) err.email = "Enter a valid email address.";
    if (!password) err.password = "Enter your password.";
    setErrors(err);
    setNotice(Object.keys(err).length ? "" : PHASE2_NOTICE);
  }

  return (
    <AuthShell title="Welcome back" subtitle="Log in to your AI HUB account.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="you@example.com" />
        <Field label="Password" name="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        <div className="text-right"><Link to="/forgot-password" className="text-sm text-brand-cyan hover:underline">Forgot password?</Link></div>
        {notice && <p role="status" className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">{notice}</p>}
        <button type="submit" className="btn-primary w-full">Log in</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">New here? <Link to="/register" className="text-brand-cyan hover:underline">Create an account</Link></p>
    </AuthShell>
  );
}

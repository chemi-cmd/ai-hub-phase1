import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import { isEmail, PHASE2_NOTICE } from "../lib";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (name.trim().length < 2) err.name = "Enter your full name.";
    if (!isEmail(email)) err.email = "Enter a valid email address.";
    if (password.length < 8) err.password = "Use at least 8 characters.";
    if (!agree) err.agree = "Please accept the Terms and Privacy Policy.";
    setErrors(err);
    setNotice(Object.keys(err).length ? "" : PHASE2_NOTICE);
  }

  return (
    <AuthShell title="Create your account" subtitle="Start free. No card required.">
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
        {notice && <p role="status" className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">{notice}</p>}
        <button type="submit" className="btn-primary w-full">Create account</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">Already registered? <Link to="/login" className="text-brand-cyan hover:underline">Log in</Link></p>
    </AuthShell>
  );
}

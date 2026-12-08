import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import { isEmail, NOT_READY_NOTICE } from "../lib/utils";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!isEmail(email)) { setError("Enter a valid email address."); setNotice(""); return; }
    setError("");
    setNotice(NOT_READY_NOTICE);
  }

  return (
    <AuthShell title="Reset password" subtitle="We'll email you a reset link.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} placeholder="you@example.com" />
        {notice && <p role="status" className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">{notice}</p>}
        <button type="submit" className="btn-primary w-full">Send reset link</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400"><Link to="/login" className="text-brand-cyan hover:underline">Back to login</Link></p>
    </AuthShell>
  );
}

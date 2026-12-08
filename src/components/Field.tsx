import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function Field({ label, error, id, ...rest }: Props) {
  const fid = id ?? rest.name;
  return (
    <div>
      <label htmlFor={fid} className="mb-1.5 block text-sm font-medium text-slate-300">{label}</label>
      <input id={fid} className="input" aria-invalid={!!error} aria-describedby={error ? `${fid}-err` : undefined} {...rest} />
      {error && <p id={`${fid}-err`} className="mt-1 text-xs text-rose-400">{error}</p>}
    </div>
  );
}

import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="AI HUB home">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-purple to-brand-cyan text-xs font-extrabold text-white">AI</span>
      <span className="text-lg font-bold tracking-tight text-white">HUB</span>
    </Link>
  );
}

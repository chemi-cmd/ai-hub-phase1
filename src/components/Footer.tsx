import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-slate-500">All-in-one AI productivity platform.</p>
        </div>
        <div className="flex gap-6 text-sm text-slate-400">
          <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white">Terms</Link>
        </div>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} AI HUB</p>
      </div>
    </footer>
  );
}

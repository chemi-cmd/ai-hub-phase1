import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const links = [
  { href: "/#tools", label: "Tools" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3" aria-label="Main">
        <Logo />
        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-slate-400 hover:text-white">{l.label}</a>
          ))}
          <Link to="/login" className="text-sm text-slate-300 hover:text-white">Log in</Link>
          <Link to="/register" className="btn-primary !py-2">Get started</Link>
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-line md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </nav>
      {open && (
        <div className="border-t border-line px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-1 py-2">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 text-slate-300 hover:bg-surface">{l.label}</a>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/login" className="btn-ghost" onClick={() => setOpen(false)}>Log in</Link>
            <Link to="/register" className="btn-primary" onClick={() => setOpen(false)}>Sign up</Link>
          </div>
        </div>
      )}
    </header>
  );
}

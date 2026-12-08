import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold text-white">{title}</h1>
        <p className="mt-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">
          Draft template for development. Have it reviewed by a qualified legal professional before launch.
        </p>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">{children}</div>
      </main>
      <Footer />
    </>
  );
}

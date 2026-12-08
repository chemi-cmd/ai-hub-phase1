import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <p className="gradient-text text-6xl font-extrabold">404</p>
        <p className="mt-2 text-slate-400">This page doesn't exist.</p>
        <Link to="/" className="btn-primary mt-6">Go home</Link>
      </div>
    </main>
  );
}
